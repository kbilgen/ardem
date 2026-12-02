import type { Metadata } from "next";
import { CollectionsView } from "@/views/CollectionsView";

export const metadata: Metadata = {
  title: "The Collections",
  description: "Bridal solitaires, coloured stones, statement pieces and bracelets by ARDEM.",
};

export default function CollectionsPage() {
  return <CollectionsView />;
}
