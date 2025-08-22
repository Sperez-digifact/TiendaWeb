"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import ShopNavbar from "@/components/ShopNavbar"; 
import Footer from "@/components/Footer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const hideNavAndFooter = ["/login"];
  const shouldHide = hideNavAndFooter.includes(pathname);

  const isShop = pathname.startsWith("/shop");

  return (
    <>
      {!shouldHide && (isShop ? <ShopNavbar /> : <Navbar />)} 
      <main>{children}</main>
      {!shouldHide && <Footer />}
    </>
  );
}
