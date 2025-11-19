import { Router, Request, Response } from "express";
import pool from "../database/connection";
import { Product } from "../types";

const router = Router();

// Get all products or filter by category
router.get("/", async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    let query = "SELECT * FROM products ORDER BY created_at DESC";
    const params: any[] = [];

    if (category && category !== "all") {
      query =
        "SELECT * FROM products WHERE category = $1 ORDER BY created_at DESC";
      params.push(category);
    }

    const result = await pool.query(query, params);

    const products: Product[] = result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      category: row.category,
      price: parseFloat(row.price),
      description: row.description,
      sizes: row.sizes,
      imageUrl: row.image_url,
      createdAt: row.created_at,
    }));

    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Get single product by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    const row = result.rows[0];
    const product: Product = {
      id: row.id,
      name: row.name,
      category: row.category,
      price: parseFloat(row.price),
      description: row.description,
      sizes: row.sizes,
      imageUrl: row.image_url,
      createdAt: row.created_at,
    };

    res.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

export default router;
