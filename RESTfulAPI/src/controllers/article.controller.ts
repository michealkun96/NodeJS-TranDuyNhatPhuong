import { Request, Response } from "express";
import Article from "../models/article.model.ts";

export const getAllArticles = async (req: Request, res: Response) => {
  const articles = await Article.find();
  res.json({ message: "Success", data: articles });
};

export const getArticleById = async (req: Request, res: Response) => {
  const article = await Article.findById(req.params.id);
  res.json({ message: "Success", data: article });
};

export const createArticle = async (req: Request, res: Response) => {
  const article = await Article.create(req.body);
  res.json({ message: "Success", data: article });
};
