# 🛍️ ShopVerse

**ShopVerse** is a modern, responsive e-commerce web application built with **Next.js 14**.  
It provides a smooth shopping experience with features like product browsing by categories, add-to-cart functionality, checkout, order history tracking, and a simple login system.

---

## 🚀 Features

✅ **Product Catalog**
- Wide range of products across multiple categories (Electronics, Beauty, Fashion, Books, Home Appliances, etc.)

✅ **Shopping Cart**
- Add, update, or remove items
- View cart total and proceed to checkout

✅ **Checkout Flow**
- Collects customer details, delivery type, and payment method  
- Simulates order placement and redirects to a success page

✅ **Order History**
- View all previously placed orders with item details and images

✅ **User Authentication**
- Simple email-based login system  
- Guest checkout option available

✅ **Responsive Design**
- Optimized for desktop and mobile devices  
- Built with modern UI principles and a **red & yellow theme**

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | **Next.js 14 (App Router)** |
| Styling | **Tailwind CSS** |
| State Management | **React Context API** |
| Icons | **Lucide React** |
| Hosting | **Vercel** (recommended) |

---

## 📂 Project Structure

src/
├── app/
│ ├── (shop)/
│ │ ├── products/
│ │ └── about/
│ ├── cart/
│ ├── confirm-details/
│ ├── checkout/
│ ├── success/
│ ├── orders/
│ ├── (auth)/
│ │ ├── signin/
│ │ └── signup/
│ ├── layout.tsx
│ └── globals.css
├── components/
│ ├── Navbar.tsx
│ ├── ui/
│ └── ...
├── context/
│ ├── CartContext.tsx
│ └── UserContext.tsx
├── data/
│ └── products.ts
└── public/images/

yaml
Copy code

---

## ⚙️ Installation & Setup

1️⃣ **Clone the repository**
```bash
git clone https://github.com/areeshaabass/shopverse.git
cd shopverse
2️⃣ Install dependencies

bash
Copy code
npm install
3️⃣ Run the development server

bash
Copy code
npm run dev
4️⃣ Open your browser and visit
👉 http://localhost:3000

🧠 About the Developer
👩‍💻 Areesha Abass

Master's Graduate in Data Engineering & Information Management

Bachelor's in Computer Systems Engineering

This project was developed as part of my Virtual Internship at Internee.pk

Passionate about web development, data management, and creating practical software solutions.

🪪 License
This project is licensed under the MIT License.
See the LICENSE file for more details.

🌐 Live Demo
Once deployed, your live demo link will go here:
👉 https://shopverse.vercel.app (example placeholder)

⭐ Acknowledgements
Special thanks to Internee.pk for providing an amazing opportunity to learn and build practical projects during my internship.

🧡 Built with passion by Areesha Abass.

yaml
Copy code
