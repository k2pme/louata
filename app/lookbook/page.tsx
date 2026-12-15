import type { Metadata } from "next";
import LookbookGrid from "@/components/LookbookGrid";
import PageHead from "@/components/PageHead";
import { BRAND } from "@/lib/data";

export const metadata: Metadata = { title: "Lookbook", description: `Les créations ${BRAND.name} en images.` };

export default function Lookbook() {
  return (
    <>
      <PageHead eyebrow="En images" title="Lookbook" lead={`L'univers ${BRAND.name} : des tenues qui mêlent tradition africaine et modernité, portées avec élégance.`} />
      <section className="lookbook" style={{ paddingTop: "1rem" }}><div className="wrap"><LookbookGrid /></div></section>
    </>
  );
}
