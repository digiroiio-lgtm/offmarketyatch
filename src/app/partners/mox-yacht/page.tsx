import type { Metadata } from "next";
import SchemaOrg from "@/components/SchemaOrg";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import MoxYachtClient from "./MoxYachtClient";

export const metadata: Metadata = pageMetadata({
  title: "MOX YACHT — Yacht Refit & Project Management Partner",
  absoluteTitle: true,
  description:
    "MOX YACHT delivers yacht refit coordination, new build production management, and owner representation across the Mediterranean. Antalya Freezone operations.",
  path: "/partners/mox-yacht",
});

export default function MoxYachtPage() {
  return (
    <>
      <SchemaOrg schema={breadcrumbSchema([{ name: "MOX YACHT", path: "/partners/mox-yacht" }])} />
      <MoxYachtClient />
    </>
  );
}
