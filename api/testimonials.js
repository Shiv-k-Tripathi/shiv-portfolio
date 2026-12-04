import connectDB, { getConnectionStatus } from "../lib/mongodb.js";
import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, trim: true, default: "Colleague / Client" },
    category: {
      type: String,
      required: true,
      enum: ["Mobile & POS", "Web App", "Analytics Dashboard", "API & Backend", "Web Dashboard"],
      default: "Mobile & POS",
    },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    date: { type: String, required: true },
    message: { type: String, required: true, trim: true },
    isApproved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Testimonial =
  mongoose.models.Testimonial || mongoose.model("Testimonial", testimonialSchema);

// Log helper
const log = (level, message, meta = {}) => {
  const timestamp = new Date().toISOString();
  const prefix = `[Testimonials API] [${timestamp}] [${level.toUpperCase()}]`;
  if (Object.keys(meta).length > 0) {
    console.log(prefix, message, meta);
  } else {
    console.log(prefix, message);
  }
};

export default async function handler(req, res) {
  const startTime = Date.now();
  const connectionStatus = getConnectionStatus();
  log("debug", "API request received", {
    method: req.method,
    url: req.url,
    mongoStatus: connectionStatus.status,
  });

  try {
    await connectDB();

    const postConnectStatus = getConnectionStatus();
    log("info", "MongoDB connected for request", {
      method: req.method,
      mongoStatus: postConnectStatus.status,
      host: postConnectStatus.host,
    });

    const { method } = req;

    switch (method) {
      case "GET":
        try {
          log("debug", "Fetching approved testimonials");
          const testimonials = await Testimonial.find({ isApproved: true })
            .sort({ createdAt: -1 })
            .select("-__v")
            .lean();

          const formatted = testimonials.map((t) => ({
            id: t._id.toString(),
            name: t.name,
            role: t.role,
            category: t.category,
            rating: t.rating,
            date: t.date,
            message: t.message,
          }));

          log("info", "Testimonials fetched successfully", {
            count: formatted.length,
            durationMs: Date.now() - startTime,
          });

          return res.status(200).json({ success: true, data: formatted });
        } catch (error) {
          log("error", "GET /api/testimonials failed", {
            error: error.message,
            durationMs: Date.now() - startTime,
          });
          return res.status(500).json({ success: false, error: "Failed to fetch testimonials" });
        }

      case "POST":
        try {
          const { name, role, category, rating, message } = req.body;

          log("debug", "Creating new testimonial", {
            name: name?.trim(),
            category,
            rating,
            messageLength: message?.length,
          });

          // Validation
          if (!name?.trim()) {
            log("warn", "Validation failed: Name is required");
            return res.status(400).json({ success: false, error: "Name is required" });
          }
          if (!message?.trim()) {
            log("warn", "Validation failed: Message is required");
            return res.status(400).json({ success: false, error: "Message is required" });
          }
          if (!category || !["Mobile & POS", "Web App", "Analytics Dashboard", "API & Backend", "Web Dashboard"].includes(category)) {
            log("warn", "Validation failed: Invalid category", { category });
            return res.status(400).json({ success: false, error: "Valid category is required" });
          }
          if (!rating || rating < 1 || rating > 5) {
            log("warn", "Validation failed: Invalid rating", { rating });
            return res.status(400).json({ success: false, error: "Rating must be between 1 and 5" });
          }

          const date = new Date().toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
          });

          const testimonial = await Testimonial.create({
            name: name.trim(),
            role: role?.trim() || "Colleague / Client",
            category,
            rating: Number(rating),
            date,
            message: message.trim(),
            isApproved: false, // Requires manual approval
          });

          log("info", "Testimonial created successfully", {
            id: testimonial._id.toString(),
            name: testimonial.name,
            isApproved: testimonial.isApproved,
            durationMs: Date.now() - startTime,
          });

          return res.status(201).json({
            success: true,
            data: {
              id: testimonial._id.toString(),
              name: testimonial.name,
              role: testimonial.role,
              category: testimonial.category,
              rating: testimonial.rating,
              date: testimonial.date,
              message: testimonial.message,
            },
            message: "Testimonial submitted for approval",
          });
        } catch (error) {
          log("error", "POST /api/testimonials failed", {
            error: error.message,
            name: error.name,
            durationMs: Date.now() - startTime,
          });
          if (error.name === "ValidationError") {
            return res.status(400).json({ success: false, error: error.message });
          }
          return res.status(500).json({ success: false, error: "Failed to submit testimonial" });
        }

      default:
        log("warn", `Method not allowed: ${method}`);
        res.setHeader("Allow", ["GET", "POST"]);
        return res.status(405).json({ success: false, error: `Method ${method} Not Allowed` });
    }
  } catch (error) {
    log("error", "Unhandled API error", {
      error: error.message,
      durationMs: Date.now() - startTime,
    });
    return res.status(500).json({ success: false, error: "Internal server error" });
  }
}