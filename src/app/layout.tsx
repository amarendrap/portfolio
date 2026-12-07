import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://amarendrap.vercel.app";
export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: { default: "Amarendra Pattnaik | Leadership. Technology. Innovation. Impact.", template: "%s | Amarendra Pattnaik" }, description: "The personal portfolio of Amarendra Pattnaik — technology and Quality Engineering leadership, community impact, cricket, photography and lifelong learning." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>; }
