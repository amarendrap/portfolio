import type { Metadata } from "next";
import { CmsPage } from "@/components/cms-page";
export const metadata: Metadata = { title: "About Amarendra" };
export default async function Page(){return <CmsPage slug="about" fallbackTitle="About Amarendra" fallbackDescription="A technology and Quality Engineering leader whose work spans enterprise delivery, team leadership, continuous improvement and community building."/>;}
