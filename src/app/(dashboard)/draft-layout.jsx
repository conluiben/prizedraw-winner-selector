"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Section from "@/components/container/Section";

export default function RootLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: "📊" },
    { name: "Prize Draw", href: "/prize-draw", icon: "🎁" },
  ];

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // return <Section>
  return (
    <>
      <h1 className="text-2xl font-bold">Hello,{}</h1>
      {children}
    </>
  );
  {
    /* {children}</Section>; */
  }
}
