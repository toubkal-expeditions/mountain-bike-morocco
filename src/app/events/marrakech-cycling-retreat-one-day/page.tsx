import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";
import { marrakechRetreat } from "@/app/events/event-ideas";

export const metadata: Metadata = {
  title: "Marrakech One-Day Cycling Retreat | Mountain Bike Morocco",
  description:
    "Plan a private one-day cycling retreat near Marrakech. Choose a ride style and pace, then confirm the route and any optional extras before booking.",
  alternates: { canonical: "/events/marrakech-cycling-retreat-one-day" },
};

export default function MarrakechCyclingRetreatPage() {
  return <EventDetailPage {...marrakechRetreat} />;
}
