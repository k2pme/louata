import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import PageHead from "@/components/PageHead";
import { BRAND, EVENTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Événements",
  description: `Les événements et rendez-vous ${BRAND.name} à ${BRAND.city}.`,
};

export default function Evenements() {
  return (
    <>
      <PageHead
        eyebrow="Agenda"
        title="Événements"
        lead={`Les rendez-vous ${BRAND.name} : ateliers créatifs, expériences et lancements.`}
      />
      <section className="events" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <div className="ev-grid">
            {EVENTS.map(e => <EventCard key={e.slug} e={e} />)}
          </div>
        </div>
      </section>
    </>
  );
}
