
import "./globals.css";
import { CartProvider } from "../context/CartContext";
import { FiltersProvider } from "../context/FilterContext";
import Header from "../components/Header";

export const metadata = {
  title: "ShoppingNow.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <FiltersProvider>
            <Header />
            {children}
          </FiltersProvider>
        </CartProvider>
      </body>
    </html>
  );
}
