import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "EstateFlow CRM | Real Estate Marketing", description: "A focused workspace for property leads, listings, campaigns and follow-ups." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
