import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";
import { winterCamp } from "@/app/events/event-ideas";

export const metadata: Metadata = {
  title: "Morocco Winter Cycling Training Camp | Mountain Bike Morocco",
  description:
    "Plan a winter cycling training camp in Morocco with progressive riding stages, recovery planning and routes tailored to your group. Dates and support confirmed by enquiry.",
  alternates: { canonical: "/events/winter-cycling-training-camp" },
};

export default function WinterCyclingTrainingCampPage() {
  return <EventDetailPage {...winterCamp} />;
}
