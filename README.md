# AURÈLE - Minimalist E-Commerce Platform

A modern, minimalist e-commerce web application inspired by Zara's design aesthetic. Built with Next.js, Node.js, TypeScript, Tailwind CSS, and PostgreSQL.

![AURÈLE Logo](https://via.placeholder.com/800x200/000000/FFFFFF?text=AURÈLE+Luxury+Fashion)

## 🎨 Features

- **Modern Design**: Minimalistic black & white aesthetic inspired by luxury fashion brands
- **Responsive Layout**: Fully responsive design that works on all devices
- **Product Catalog**: Browse products by category (Women, Men, Accessories)
- **Shopping Cart**: Persistent cart with add/remove functionality
- **Checkout Process**: Complete checkout flow with order management
- **REST API**: Backend API built with Express and PostgreSQL
- **Type Safety**: Full TypeScript support across frontend and backend

## 🛠️ Tech Stack

### Frontend

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **Axios** - HTTP client for API requests

### Backend

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **PostgreSQL** - Relational database
- **TypeScript** - Type-safe backend development

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd "Brand ecomm"
```

### 2. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 3. Configure Environment Variables

**Frontend** - Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

**Backend** - Create `.env` in the `backend` directory:

```env
PORT=4000
DATABASE_URL=postgresql://postgres:password@localhost:5432/noir_ecommerce

DB_HOST=localhost
DB_PORT=5432
DB_NAME=noir_ecommerce
DB_USER=postgres
DB_PASSWORD=your_password_here
```

### 4. Set Up PostgreSQL Database

```bash
# Create database
psql -U postgres
CREATE DATABASE noir_ecommerce;
\q
```

### 5. Run Database Migrations

```bash
cd backend
npm run db:migrate
cd ..
```

This will create all necessary tables and insert sample product data.

### 6. Start the Development Servers

**Option 1: Start Both Servers Concurrently**

```bash
npm run dev
```

**Option 2: Start Servers Separately**

Terminal 1 (Frontend):

```bash
npm run dev:frontend
```

Terminal 2 (Backend):

```bash
npm run dev:backend
```

The application will be available at:

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000

## 📁 Project Structure

```
Brand ecomm/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── product/[id]/      # Product detail page
│   ├── checkout/          # Checkout page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── ProductGrid.tsx
│   ├── ProductCard.tsx
│   ├── ProductDetail.tsx
│   ├── CartSidebar.tsx
│   ├── CheckoutForm.tsx
│   └── Footer.tsx
├── store/                 # State management
│   └── cartStore.ts       # Zustand cart store
├── lib/                   # Utilities
│   └── api.ts            # API client
├── types/                 # TypeScript types
│   └── index.ts
├── backend/               # Backend API
│   ├── src/
│   │   ├── server.ts     # Express server
│   │   ├── database/     # Database connection & migrations
│   │   ├── routes/       # API routes
│   │   └── types/        # Backend types
│   ├── package.json
│   └── tsconfig.json
├── tailwind.config.ts     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── package.json           # Frontend dependencies
```

## 🎯 API Endpoints

### Products

- `GET /api/products` - Get all products
- `GET /api/products?category={category}` - Filter products by category
- `GET /api/products/:id` - Get single product

### Orders

- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details

## 💾 Database Schema

### Products Table

- `id` - Serial primary key
- `name` - Product name
- `category` - Product category (women, men, accessories)
- `price` - Product price (decimal)
- `description` - Product description
- `sizes` - Available sizes (array)
- `image_url` - Product image URL (optional)
- `created_at` - Timestamp

### Orders Table

- `id` - Serial primary key
- `user_id` - Foreign key to users
- `total` - Order total (decimal)
- `status` - Order status (pending, completed, etc.)
- `shipping_address` - Shipping details (JSON)
- `payment_details` - Payment info (JSON)
- `created_at` - Timestamp

### Order Items Table

- `id` - Serial primary key
- `order_id` - Foreign key to orders
- `product_id` - Foreign key to products
- `product_name` - Product name snapshot
- `price` - Price at time of order
- `size` - Selected size
- `quantity` - Item quantity
- `created_at` - Timestamp

## 🎨 Design Philosophy

AURÈLE embraces a minimalist design aesthetic with:

- **Black & White Color Scheme**: Timeless and elegant
- **Clean Typography**: Cormorant Garamond for headings, Jost for body
- **Generous White Space**: Allowing content to breathe
- **Subtle Animations**: Smooth transitions and hover effects
- **Mobile-First**: Responsive design for all screen sizes

## 🔧 Development

### Build for Production

```bash
# Build frontend
npm run build

# Build backend
cd backend
npm run build
```

### Start Production Server

```bash
# Start frontend
npm start

# Start backend
cd backend
npm start
```

## 📝 Sample Products

The application comes with 12 sample products across three categories:

- **Women**: Blazers, dresses, turtlenecks, trousers, shirts
- **Men**: Trench coats, dress shirts, sweaters, suit pants
- **Accessories**: Crossbody bags, scarves, watches

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

Created with ❤️ for modern e-commerce

## 🙏 Acknowledgments

- Design inspiration from Zara and other luxury fashion brands
- Next.js and React teams for excellent frameworks
- PostgreSQL for robust database management
