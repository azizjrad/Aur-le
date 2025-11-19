-- Create database
CREATE DATABASE aurele_ecommerce;

-- Connect to the database
\c aurele_ecommerce;

-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  sizes TEXT[] NOT NULL,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  total DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address JSONB NOT NULL,
  payment_details JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create order_items table
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id),
  product_name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  size VARCHAR(50) NOT NULL,
  quantity INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample products
INSERT INTO products (name, category, price, description, sizes) VALUES
('Tailored Wool Blazer', 'women', 295.00, 'A timeless piece crafted from premium wool. Features a structured silhouette with peak lapels and subtle shoulder padding.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
('Silk Midi Dress', 'women', 425.00, 'Elegant silk dress with a flowing midi length. Made from 100% mulberry silk.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
('Cashmere Turtleneck', 'women', 185.00, 'Luxuriously soft cashmere turtleneck in a classic silhouette.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
('Leather Trench Coat', 'men', 895.00, 'Statement leather trench coat with a modern cut. Crafted from premium Italian leather.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
('Cotton Dress Shirt', 'men', 125.00, 'Crisp cotton dress shirt with a contemporary fit. Made from Egyptian cotton.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
('Merino Wool Sweater', 'men', 165.00, 'Classic crewneck sweater in fine merino wool.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
('Leather Crossbody Bag', 'accessories', 345.00, 'Minimalist leather crossbody bag. Crafted from full-grain Italian leather.', ARRAY['One Size']),
('Silk Scarf', 'accessories', 95.00, 'Versatile silk scarf with hand-rolled edges. Made from 100% pure silk.', ARRAY['One Size']),
('Wide Leg Trousers', 'women', 195.00, 'High-waisted wide leg trousers in premium wool blend.', ARRAY['XS', 'S', 'M', 'L', 'XL']),
('Minimalist Watch', 'accessories', 275.00, 'Sleek minimalist watch with Japanese quartz movement.', ARRAY['One Size']),
('Slim Fit Suit Pants', 'men', 175.00, 'Tailored suit pants with a modern slim fit.', ARRAY['S', 'M', 'L', 'XL', 'XXL']),
('Oversized Shirt', 'women', 145.00, 'Contemporary oversized shirt in crisp cotton poplin.', ARRAY['XS', 'S', 'M', 'L', 'XL']);

-- Create indexes for better performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
