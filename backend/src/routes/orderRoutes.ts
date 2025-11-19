import { Router, Request, Response } from "express";
import pool from "../database/connection";
import { Order } from "../types";

const router = Router();

// Create a new order
router.post("/", async (req: Request, res: Response) => {
  const client = await pool.connect();

  try {
    const order: Order = req.body;

    await client.query("BEGIN");

    // Create or get user
    let userId: number;
    const userResult = await client.query(
      "INSERT INTO users (email) VALUES ($1) ON CONFLICT (email) DO UPDATE SET email = $1 RETURNING id",
      [order.shippingAddress.email]
    );
    userId = userResult.rows[0].id;

    // Create order
    const orderResult = await client.query(
      `INSERT INTO orders (user_id, total, status, shipping_address, payment_details)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        userId,
        order.total,
        "pending",
        JSON.stringify(order.shippingAddress),
        JSON.stringify({
          cardNumber: order.paymentDetails.cardNumber.slice(-4),
          expiryDate: order.paymentDetails.expiryDate,
        }),
      ]
    );

    const orderId = orderResult.rows[0].id;

    // Create order items
    for (const item of order.items) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name, price, size, quantity)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          orderId,
          item.product.id,
          item.product.name,
          item.product.price,
          item.size,
          item.quantity,
        ]
      );
    }

    await client.query("COMMIT");

    res.status(201).json({
      id: orderId,
      userId,
      status: "pending",
      message: "Order created successfully",
    });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Failed to create order" });
  } finally {
    client.release();
  }
});

// Get order by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const orderResult = await pool.query("SELECT * FROM orders WHERE id = $1", [
      id,
    ]);

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }

    const itemsResult = await pool.query(
      "SELECT * FROM order_items WHERE order_id = $1",
      [id]
    );

    const order = {
      id: orderResult.rows[0].id,
      userId: orderResult.rows[0].user_id,
      total: parseFloat(orderResult.rows[0].total),
      status: orderResult.rows[0].status,
      shippingAddress: orderResult.rows[0].shipping_address,
      items: itemsResult.rows,
      createdAt: orderResult.rows[0].created_at,
    };

    res.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ error: "Failed to fetch order" });
  }
});

export default router;
