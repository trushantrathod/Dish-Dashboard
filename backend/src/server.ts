import cors from "cors";
import express from "express";
import { env } from "./config/env";
import { dishRouter } from "./routes/dishRoutes";
import { errorHandler } from "./middleware/errorHandler";
import { notFound } from "./middleware/notFound";

const app = express();

app.use(
  cors({
    origin: env.frontendUrl,
    methods: ["GET", "PATCH"],
    credentials: true
  })
);
app.use(express.json());

app.get("/health", (_request, response) => {
  response.status(200).json({
    success: true,
    message: "Dish Dashboard API is running."
  });
});

app.use("/api/dishes", dishRouter);
app.use(notFound);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Dish Dashboard API is running on http://localhost:${env.port}`);
});
