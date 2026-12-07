import type { Metadata } from "next";
import { CmsPage } from "@/components/cms-page";
export const metadata: Metadata = { title: "Community and DCCC" };
export default async function Page(){return <CmsPage slug="community" fallbackTitle="Community and DCCC" fallbackDescription="Durham Champions Cricket Club is a community initiative built around participation, belonging, sportsmanship and a safe, respected sporting environment."/>;}
