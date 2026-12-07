import type { Metadata } from "next";
import { CmsPage } from "@/components/cms-page";
export const metadata: Metadata = { title: "Expertise" };
export default async function Page(){return <CmsPage slug="expertise" fallbackTitle="Expertise" fallbackDescription="Quality Engineering, test strategy, automation, enterprise testing, governance, delivery excellence and people leadership."/>;}
