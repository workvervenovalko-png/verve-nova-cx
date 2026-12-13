import mongoose, { Schema, model, models } from "mongoose";

const CxBlogSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    category: { type: String, default: "CX & BPO Noida" },
    content: { type: String, required: true },
    author: { type: String, required: true, default: "Verve Nova CX Editorial Team" },
    coverImage: { type: String },
    tags: [{ type: String }],
    readTime: { type: String, default: "5 min read" },
    seoKeywords: [{ type: String }],
    metaDescription: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  {
    collection: "cx_blogs",
  }
);

const CxBlog = models.CxBlog || model("CxBlog", CxBlogSchema);

export default CxBlog;
