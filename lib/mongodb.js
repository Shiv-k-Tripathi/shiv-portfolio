import mongoose from "mongoose";
import { config } from "dotenv";
import { resolve } from "path";

// Load .env.local for local development (Vercel dev doesn't always pass env to functions)
config({ path: resolve(process.cwd(), ".env.local") });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

// Log helper with timestamps
const log = (level, message, meta = {}) => {
  const timestamp = new Date().toISOString();
  const prefix = `[MongoDB] [${timestamp}] [${level.toUpperCase()}]`;
  if (Object.keys(meta).length > 0) {
    console.log(prefix, message, meta);
  } else {
    console.log(prefix, message);
  }
};

// Connection event listeners
mongoose.connection.on("connected", () => {
  log("info", "Mongoose connected to MongoDB", {
    host: mongoose.connection.host,
    port: mongoose.connection.port,
    name: mongoose.connection.name,
  });
});

mongoose.connection.on("error", (err) => {
  log("error", "Mongoose connection error", { error: err.message });
});

mongoose.connection.on("disconnected", () => {
  log("warn", "Mongoose disconnected from MongoDB");
});

mongoose.connection.on("reconnected", () => {
  log("info", "Mongoose reconnected to MongoDB");
});

mongoose.connection.on("close", () => {
  log("info", "Mongoose connection closed");
});

// Handle process termination gracefully
if (process.env.NODE_ENV !== "production") {
  process.on("SIGINT", async () => {
    await mongoose.connection.close();
    log("info", "Mongoose connection closed due to app termination");
    process.exit(0);
  });
}

async function connectDB() {
  // Return cached connection if available
  if (cached.conn) {
    log("debug", "Using cached MongoDB connection");
    return cached.conn;
  }

  // Return existing promise if connection is in progress
  if (cached.promise) {
    log("debug", "Connection already in progress, awaiting...");
    try {
      cached.conn = await cached.promise;
      log("info", "MongoDB connection established (from pending promise)");
      return cached.conn;
    } catch (e) {
      cached.promise = null;
      throw e;
    }
  }

  log("info", "Initiating new MongoDB connection...");

  const opts = {
    bufferCommands: false,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    family: 4, // Use IPv4, skip trying IPv6
    // Connection monitoring
    heartbeatFrequencyMS: 10000,
    // Retry logic
    retryWrites: true,
    retryReads: true,
  };

  cached.promise = mongoose
    .connect(MONGODB_URI, opts)
    .then((mongooseInstance) => {
      log("info", "MongoDB connection successful", {
        host: mongooseInstance.connection.host,
        port: mongooseInstance.connection.port,
        database: mongooseInstance.connection.name,
        readyState: mongooseInstance.connection.readyState, // 1 = connected
      });
      return mongooseInstance;
    })
    .catch((error) => {
      log("error", "MongoDB connection failed", {
        error: error.message,
        code: error.code,
      });
      cached.promise = null;
      throw error;
    });

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null;
    throw e;
  }
}

// Export a helper to check connection status
export function getConnectionStatus() {
  const readyState = mongoose.connection.readyState;
  const states = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  };
  return {
    readyState,
    status: states[readyState] || "unknown",
    host: mongoose.connection.host,
    port: mongoose.connection.port,
    name: mongoose.connection.name,
  };
}

export default connectDB;