import connectDB, { getConnectionStatus } from "../lib/mongodb.js";
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
    subject: { type: String, trim: true },
    phone: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Contact = mongoose.models.Contact || mongoose.model("Contact", contactSchema);

// Create unique index on email (runs once on first request)
Contact.collection.createIndex({ email: 1 }, { unique: true }).catch(() => {});

// Log helper
const log = (level, message, meta = {}) => {
  const timestamp = new Date().toISOString();
  const prefix = `[Contact API] [${timestamp}] [${level.toUpperCase()}]`;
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
      case "POST":
        try {
          const { name, email, subject, phone, message } = req.body;

          log("debug", "Creating new contact submission", {
            name: name?.trim(),
            email: email?.trim(),
            subject: subject?.trim(),
            phone: phone?.trim(),
            messageLength: message?.length,
          });

          // Validation
          if (!name?.trim()) {
            log("warn", "Validation failed: Name is required");
            return res.status(400).json({ success: false, error: "Name is required" });
          }
          if (!email?.trim()) {
            log("warn", "Validation failed: Email is required");
            return res.status(400).json({ success: false, error: "Email is required" });
          }
          if (!message?.trim()) {
            log("warn", "Validation failed: Message is required");
            return res.status(400).json({ success: false, error: "Message is required" });
          }

          // Basic email format validation
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(email)) {
            log("warn", "Validation failed: Invalid email format", { email });
            return res.status(400).json({ success: false, error: "Valid email is required" });
          }

          // Check for duplicate email
          const existingContact = await Contact.findOne({ email: email.trim().toLowerCase() });
          if (existingContact) {
            log("warn", "Duplicate email submission blocked", { email: email.trim().toLowerCase() });
            return res.status(409).json({ 
              success: false, 
              error: "This email has already been used to submit a message. Please check your inbox for our response or use a different email." 
            });
          }

          const contact = await Contact.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            subject: subject?.trim() || "",
            phone: phone?.trim() || "",
            message: message.trim(),
          });

          log("info", "Contact submission created successfully", {
            id: contact._id.toString(),
            name: contact.name,
            email: contact.email,
            durationMs: Date.now() - startTime,
          });

          return res.status(201).json({
            success: true,
            data: {
              id: contact._id.toString(),
              name: contact.name,
              email: contact.email,
              subject: contact.subject,
              phone: contact.phone,
              message: contact.message,
              createdAt: contact.createdAt,
            },
            message: "Message sent successfully! I'll get back to you soon.",
          });
        } catch (error) {
          log("error", "POST /api/contact failed", {
            error: error.message,
            name: error.name,
            durationMs: Date.now() - startTime,
          });
          if (error.name === "ValidationError") {
            return res.status(400).json({ success: false, error: error.message });
          }
          return res.status(500).json({ success: false, error: "Failed to send message" });
        }

      default:
        log("warn", `Method not allowed: ${method}`);
        res.setHeader("Allow", ["POST"]);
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