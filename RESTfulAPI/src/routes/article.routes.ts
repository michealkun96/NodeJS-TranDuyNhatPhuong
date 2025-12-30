import express from "express";
import type { Request, Response } from "express";
import mongoose from "mongoose";
import Article from "../models/article.model.ts";

const { Router } = express;
const router = Router();

// GET ALL articles
router.get("/", async (_req: Request, res: Response) => {
  const articles = await Article.find();
  res.json(articles);
});

// GET article by ID
router.get("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid article id" });
  }

  const article = await Article.findById(id);

  if (!article) {
    return res.status(404).json({ message: "Article not found" });
  }

  res.json(article);
});

export default router;
