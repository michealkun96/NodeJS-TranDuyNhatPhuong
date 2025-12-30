import express from "express";
import articleRoutes from "./routes/article.routes.ts";

const app = express();

app.use(express.json());
app.use("/api/articles", articleRoutes);

export default app;
