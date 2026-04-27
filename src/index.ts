import express, { Request, Response } from "express";
import usersRouter from "./routes/users.routes";
import listingsRouter from "./routes/listings.routes";

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Mount routers
app.use("/users", usersRouter);
app.use("/listings", listingsRouter);

// Root endpoint
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Welcome to Airbnb API",
    endpoints: {
      users: "/users",
      listings: "/listings"
    }
  });
});

// 404 handler - must be after all other routes
app.use((req: Request, res: Response) => {
  res.status(404).json({ 
    error: "Route not found",
    path: req.path 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});