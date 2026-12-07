import type { Metadata } from "next";
import { CmsPage } from "@/components/cms-page";
export const metadata: Metadata = { title: "Career journey" };
export default async function Page(){return <CmsPage slug="journey" fallbackTitle="Career journey" fallbackDescription="A career across technology services, consulting and financial services, with a continuing focus on software quality, enterprise testing and leadership."/>;}
