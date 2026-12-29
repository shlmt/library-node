import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import swaggerUi from "swagger-ui-express";

import { connectDB } from "./config/db.js";
import { openApiSpec } from "./config/openapi.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { requireAuth } from "./middleware/requireAuth.js";

import authRoutes from "./entities/auth/auth.routes.js";
import memberRoutes from "./entities/member/member.routes.js";
import bookRoutes from "./entities/book/book.routes.js";
import bookCopyRoutes from "./entities/bookCopy/bookCopy.routes.js";
import loanRoutes from "./entities/loan/loan.routes.js";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors());
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 8, // 8 hours
    },
  }),
);

// Auth (public)
app.use("/api/auth", authRoutes);

// API (admin only)
app.use("/api/members", requireAuth, memberRoutes);
app.use("/api/books", requireAuth, bookRoutes);
app.use("/api/book-copies", requireAuth, bookCopyRoutes);
app.use("/api", requireAuth, loanRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
app.use(errorHandler);

// Start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`Swagger UI running on http://localhost:${PORT}/api-docs`);
    });
}).catch((err) => {
    console.error("Failed to connect to the database:", err);
    process.exit(1);
});
