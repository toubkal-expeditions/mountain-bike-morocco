import type { Metadata } from "next";
import EventDetailPage from "@/components/events/EventDetailPage";
import { moroccoTrainingCamp } from "@/app/events/event-ideas";

export const metadata: Metadata = {
  title: "Morocco Cycling Training Camp for Teams and Clubs | Mountain Bike Morocco",
  description:
    "Arrange a custom Morocco cycling training camp for a club or team. Choose road, gravel, MTB or e-MTB, then confirm routes, dates and services by enquiry.",
  alternates: { canonical: "/events/morocco-cycling-training-camp" },
};

export default function MoroccoCyclingTrainingCampPage() {
  return <EventDetailPage {...moroccoTrainingCamp} />;
}
