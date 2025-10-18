// src/app/layout.tsx
import "../styles/globals.css";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext";
import { UserProvider } from "@/context/UserContext";

export const metadata = {
  title: "ShopVerse",
  description: "Your one-stop online store",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <UserProvider>
          <CartProvider>
            <Navbar />
            <main className="pt-16 min-h-screen bg-gray-50">{children}</main>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}
