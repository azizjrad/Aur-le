import pool from "./connection";

const createTables = async () => {
  const client = await pool.connect();

  try {
    console.log("🔄 Starting database migration...");

    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✅ Users table created");

    // Create products table
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        description TEXT,
        sizes TEXT[] NOT NULL,
        image_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✅ Products table created");

    // Create orders table
    await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        total DECIMAL(10, 2) NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        shipping_address JSONB NOT NULL,
        payment_details JSONB NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✅ Orders table created");

    // Create order_items table
    await client.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id SERIAL PRIMARY KEY,
        order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
        product_id INTEGER REFERENCES products(id),
        product_name VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        size VARCHAR(50) NOT NULL,
        quantity INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("✅ Order items table created");

    // Insert sample products
    const checkProducts = await client.query("SELECT COUNT(*) FROM products");
    if (parseInt(checkProducts.rows[0].count) === 0) {
      await client.query(`
        INSERT INTO products (name, category, price, description, sizes) VALUES
        ('Tailored Wool Blazer', 'women', 295.00, 'A timeless piece crafted from premium wool. Features a structured silhouette with peak lapels and subtle shoulder padding. Perfect for both professional and evening wear.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
        ('Silk Midi Dress', 'women', 425.00, 'Elegant silk dress with a flowing midi length. Features a subtle V-neckline and delicate draping that flatters every figure. Made from 100% mulberry silk.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
        ('Cashmere Turtleneck', 'women', 185.00, 'Luxuriously soft cashmere turtleneck in a classic silhouette. Features ribbed details and a relaxed fit. Essential for layering during colder months.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
        ('Leather Trench Coat', 'men', 895.00, 'Statement leather trench coat with a modern cut. Features double-breasted closure, wide lapels, and a belted waist. Crafted from premium Italian leather.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
        ('Cotton Dress Shirt', 'men', 125.00, 'Crisp cotton dress shirt with a contemporary fit. Features mother-of-pearl buttons and French cuffs. Made from Egyptian cotton for superior comfort.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
        ('Merino Wool Sweater', 'men', 165.00, 'Classic crewneck sweater in fine merino wool. Features ribbed hem and cuffs with a regular fit. Versatile piece for any wardrobe.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
        ('Leather Crossbody Bag', 'accessories', 345.00, 'Minimalist leather crossbody bag with adjustable strap. Features multiple compartments and magnetic closure. Crafted from full-grain Italian leather.', ARRAY['One Size']),
        ('Silk Scarf', 'accessories', 95.00, 'Versatile silk scarf with hand-rolled edges. Features a timeless geometric pattern. Made from 100% pure silk.', ARRAY['One Size']),
        ('Wide Leg Trousers', 'women', 195.00, 'High-waisted wide leg trousers in premium wool blend. Features front pleats and side pockets. Elongates the silhouette with a sophisticated drape.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
        ('Minimalist Watch', 'accessories', 275.00, 'Sleek minimalist watch with Japanese quartz movement. Features sapphire crystal glass and Italian leather strap. Water resistant to 50m.', ARRAY['One Size']),
        ('Slim Fit Suit Pants', 'men', 175.00, 'Tailored suit pants with a modern slim fit. Features flat front and side pockets. Made from Italian wool blend for superior drape.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
        ('Oversized Shirt', 'women', 145.00, 'Contemporary oversized shirt in crisp cotton poplin. Features dropped shoulders and a relaxed fit. Perfect for effortless everyday style.', ARRAY['XS', 'S', 'M', 'L', 'XL'])
      `);
      console.log("✅ Sample products inserted");
    }

    console.log("🎉 Database migration completed successfully!");
  } catch (error) {
    console.error("❌ Error during migration:", error);
    throw error;
  } finally {
    client.release();
  }
};

// Run migration
createTables()
  .then(() => {
    console.log("✅ Migration script finished");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  });
