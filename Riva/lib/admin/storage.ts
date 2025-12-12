import fs from "fs";
import path from "path";

// Only use these functions in server-side code (API routes)
// They use Node.js fs which is not available in the browser

const DATA_DIR = path.join(process.cwd(), "data");
const BLOGS_DIR = path.join(process.cwd(), "data", "blogs");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// Ensure directories exist
export function ensureDirectories() {
  if (typeof window !== "undefined") {
    throw new Error("ensureDirectories can only be called server-side");
  }
  [BLOGS_DIR, UPLOADS_DIR].forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
}

// Blog storage
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  published: boolean;
  tags: string[];
  category: string;
}

export function getAllBlogs(): BlogPost[] {
  if (typeof window !== "undefined") {
    throw new Error("getAllBlogs can only be called server-side");
  }
  ensureDirectories();
  const blogsFile = path.join(BLOGS_DIR, "blogs.json");
  
  if (!fs.existsSync(blogsFile)) {
    fs.writeFileSync(blogsFile, JSON.stringify([], null, 2));
    return [];
  }
  
  try {
    const data = fs.readFileSync(blogsFile, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading blogs:", error);
    return [];
  }
}

export function getBlogById(id: string): BlogPost | null {
  if (typeof window !== "undefined") {
    throw new Error("getBlogById can only be called server-side");
  }
  const blogs = getAllBlogs();
  return blogs.find((blog) => blog.id === id) || null;
}

export function getBlogBySlug(slug: string): BlogPost | null {
  if (typeof window !== "undefined") {
    throw new Error("getBlogBySlug can only be called server-side");
  }
  const blogs = getAllBlogs();
  return blogs.find((blog) => blog.slug === slug) || null;
}

export function saveBlog(blog: BlogPost): void {
  if (typeof window !== "undefined") {
    throw new Error("saveBlog can only be called server-side");
  }
  ensureDirectories();
  const blogs = getAllBlogs();
  const existingIndex = blogs.findIndex((b) => b.id === blog.id);
  
  if (existingIndex >= 0) {
    blogs[existingIndex] = { ...blog, updatedAt: new Date().toISOString() };
  } else {
    blogs.push({
      ...blog,
      id: blog.id || `blog_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      publishedAt: blog.publishedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }
  
  const blogsFile = path.join(BLOGS_DIR, "blogs.json");
  fs.writeFileSync(blogsFile, JSON.stringify(blogs, null, 2));
}

export function deleteBlog(id: string): boolean {
  if (typeof window !== "undefined") {
    throw new Error("deleteBlog can only be called server-side");
  }
  ensureDirectories();
  const blogs = getAllBlogs();
  const filtered = blogs.filter((b) => b.id !== id);
  
  if (filtered.length === blogs.length) {
    return false; // Blog not found
  }
  
  const blogsFile = path.join(BLOGS_DIR, "blogs.json");
  fs.writeFileSync(blogsFile, JSON.stringify(filtered, null, 2));
  return true;
}

// Page data storage
export function getPageData(pageName: string): { [key: string]: unknown } | { raw: string; type: string } | null {
  if (typeof window !== "undefined") {
    throw new Error("getPageData can only be called server-side");
  }
  const pageFile = path.join(DATA_DIR, "pages", `${pageName}.ts`);
  const jsonFile = path.join(DATA_DIR, "pages", `${pageName}.json`);
  
  // Try JSON first (for admin-edited data), then TS file
  if (fs.existsSync(jsonFile)) {
    try {
      const data = fs.readFileSync(jsonFile, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error reading JSON for ${pageName}:`, error);
    }
  }
  
  if (fs.existsSync(pageFile)) {
    try {
      const data = fs.readFileSync(pageFile, "utf-8");
      // Return raw TS file content - in production, parse and convert to JSON
      return { raw: data, type: "typescript" };
    } catch (error) {
      console.error(`Error reading page data for ${pageName}:`, error);
    }
  }
  
  return null;
}

export function savePageData(pageName: string, data: { [key: string]: unknown }): void {
  if (typeof window !== "undefined") {
    throw new Error("savePageData can only be called server-side");
  }
  ensureDirectories();
  // Save as JSON for easy editing
  const jsonFile = path.join(DATA_DIR, "pages", `${pageName}.json`);
  fs.writeFileSync(jsonFile, JSON.stringify(data, null, 2));
  
  // Optionally: Generate TypeScript file from JSON
  // This would require a more complex implementation
}

// Image upload
export function saveUploadedFile(fileName: string, buffer: Buffer): string {
  if (typeof window !== "undefined") {
    throw new Error("saveUploadedFile can only be called server-side");
  }
  ensureDirectories();
  const filePath = path.join(UPLOADS_DIR, fileName);
  fs.writeFileSync(filePath, buffer);
  return `/uploads/${fileName}`;
}

export function deleteUploadedFile(fileName: string): boolean {
  if (typeof window !== "undefined") {
    throw new Error("deleteUploadedFile can only be called server-side");
  }
  const filePath = path.join(UPLOADS_DIR, fileName);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return true;
  }
  return false;
}

