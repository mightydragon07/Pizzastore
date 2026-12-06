import type { Metadata } from "next";
import MenuExplorer from "@/components/MenuExplorer";
import ClosingCTA from "@/components/ClosingCTA";

export const metadata: Metadata = {
  title: "Menu — Orca Pizza",
  description:
    "Browse our wood-fired pizzas — classics, specialty pies and vegetarian options — in three sizes.",
};

export default function MenuPage() {
  return (
    <>
      <MenuExplorer />
      <ClosingCTA />
    </>
  );
}
