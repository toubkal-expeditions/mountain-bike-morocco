import type { Metadata } from "next";
import JournalGuideArticle from "@/components/journal/JournalGuideArticle";

export const metadata: Metadata = {
  title: "How Difficult Is Cycling in Morocco? Distance & Elevation Guide",
  description: "Learn how distance, elevation gain, terrain, altitude and support affect cycling difficulty in Morocco, and what to ask before booking.",
  alternates: { canonical: "/journal/cycling-difficulty-morocco" },
  openGraph: { title: "How Difficult Is Cycling in Morocco?", description: "A practical guide to understanding cycling tour grades, daily distance, climbing and terrain in Morocco.", type: "article", images: ["/images/singletrack-mtb-atlas-mountains.jpg"] },
};

export default function CyclingDifficultyMoroccoPage() {
  return <JournalGuideArticle
    slug="cycling-difficulty-morocco"
    title="How Difficult Is Cycling in Morocco?"
    category="CHOOSING YOUR RIDE"
    readTime="6 min read"
    deck="A tour labelled easy, moderate or challenging can mean different things from one operator to another. Learn how to assess distance, climbing, surface, altitude and support before choosing a Morocco cycling trip."
    image="/images/singletrack-mtb-atlas-mountains.jpg"
    imageAlt="Mountain-bike trail crossing varied terrain in Morocco"
    imageCaption="Terrain and elevation can change the effort required by the same daily distance."
    lead="Cycling difficulty is not a single number. A short rocky trail with steep climbs may be more demanding than a much longer paved ride, while a support vehicle or e-bike can change the day without removing every physical or technical challenge. Look at the complete stage description before deciding whether a tour suits you."
    ctaTitle="Choose a route that fits your experience."
    ctaText="Tell us how you ride, what surfaces you enjoy and the kind of daily effort you want. We can help you compare route options and clarify the challenge of each stage."
    sections={[
      { id: "distance-and-time", title: "Distance is only the starting point", paragraphs: ["Kilometres are easy to compare, but they do not describe how long a ride will take or how tiring it may feel. A stage with climbing, rough surfaces, navigation stops or hot conditions may take much longer than the same distance on smooth, flat roads. Stops for meals, photos and villages also shape the day.", "Ask for expected riding time as well as distance, and whether the figure includes transfers or only time on the bike. Clarify the planned start, finish and any cut-off or regrouping arrangements. This gives you a more realistic sense of the day than a distance figure on its own."] },
      { id: "elevation-gain", title: "Understand elevation gain and descent", paragraphs: ["Elevation gain describes the amount of climbing accumulated over a route. It does not show how steep or continuous each climb is, where the climbing happens, or how much technical descending follows. Two days with similar total ascent can feel very different depending on gradient, altitude, surface and the distribution of effort.", "Ask where the main climbs and descents occur and whether they are paved, gravel, rocky or singletrack. For road cycling, long gradients and mountain-pass descents matter; for MTB and gravel, the surface and line choice can make climbing or descending more technical."] , tip: { title: "Ask for the stage profile", text: "Request the daily distance, ascent, highest point, expected riding time and a plain-language description of the most demanding sections." } },
      { id: "terrain-and-skills", title: "Check terrain and technical skills", paragraphs: ["A route description should explain the riding surface, not just the region. Mountain routes may include loose rock, embedded stones, narrow paths, steep sections or hike-a-bike. Gravel routes can alternate between compact tracks, rougher ground and paved links. Road routes still vary in surface quality, traffic exposure and descent conditions.", "When discussing skill level, be specific about what you can comfortably ride: loose corners, steep descents, rocky steps, narrow trails, sustained climbs or riding in a group. Share what you prefer to avoid as well. This helps a guide recommend a suitable route or an alternative when one is available."] },
      { id: "bike-style-and-support", title: "Consider bike style and support", paragraphs: ["A conventional MTB, E-MTB, gravel bike and road bike each change the ride, but none automatically makes a route easy. E-MTB assistance can support climbing effort, yet riders still need control on the descent and a realistic battery plan. A gravel bike is suitable only when its tyres, gearing and geometry match the surfaces. Road cyclists need to consider climbing, traffic and the length of unsupported stretches.", "Support affects logistics and options. Ask whether a guide, vehicle, luggage transfer, mechanical assistance, water or shorter alternative is included. Find out what happens if you need to stop early or if weather makes a planned section unsuitable. Support should be clearly described; do not assume it is available because a tour is guided."] },
      { id: "match-level", title: "Match the trip to your current riding", paragraphs: ["Use your recent rides as a reference. Think about the longest comfortable ride you have completed, typical climbing, the surfaces you handle confidently and how you recover the next day. If the tour includes several stages, consider whether you can manage the effort on consecutive days rather than judging each stage in isolation.", "Be candid about your experience and goals. A good match can still feel like an adventure, but the challenge should be understood in advance. If you are between levels, ask about private guiding, an easier option, a rest day or a route that can be adjusted to the group."] , bullets: ["What distance and climbing do I ride comfortably now?", "Which surfaces and technical features am I confident on?", "How do I feel after two or more consecutive riding days?", "What support and shorter options are actually available?", "Does the itinerary include altitude, heat or remote sections?"] },
      { id: "questions-before-booking", title: "Questions to ask before booking", paragraphs: ["Ask the organiser to describe a typical stage and the hardest day in plain language. Request the day-by-day distance and ascent, route surfaces, estimated riding time, elevation range, accommodation plan and support details. Confirm whether metrics are approximate and what conditions or group preferences could change the route.", "Use the same questions for every trip you compare. That makes it easier to see whether the difference is the route, the service level or simply how each operator uses words such as moderate and challenging."] },
    ]}
    faqs={[
      { question: "What does moderate cycling difficulty mean in Morocco?", answer: "There is no universal grading scale. Ask for exact daily distance, climbing, surface, technical features, altitude and support, then compare those details with your own recent riding." },
      { question: "Is a longer route always harder?", answer: "No. Distance is one factor. Climbing, gradient, terrain, heat, altitude, technical sections and repeated days can make a shorter ride more demanding." },
      { question: "Does an E-MTB make a challenging tour easy?", answer: "Pedal assistance can reduce some climbing effort, but it does not remove technical handling, descending, battery management or the need to match the itinerary to your experience." },
      { question: "What information should I request from a tour operator?", answer: "Ask for the daily distance and ascent, expected ride time, route surfaces, highest points, technical features, support plan and alternatives if you need a shorter day." },
    ]}
    related={[
      { category: "TRAINING", title: "Training for Atlas Cycling", text: "Prepare with steady endurance, climbing practice and route-specific skills.", image: "/images/atlas-valley-cycling-morocco.jpg", href: "/journal/training-for-atlas-cycling" },
      { category: "ATLAS MTB", title: "A Rider’s Guide to Mountain Biking in the High Atlas", text: "Understand trail variety, route planning and responsible riding in the mountains.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/journal/high-atlas-mtb-guide" },
      { category: "TRIP PLANNING", title: "Morocco Cycling Tour Cost", text: "Compare group size, itinerary and included services when requesting a quote.", image: "/images/cycling-holiday-morocco.jpg", href: "/journal/morocco-cycling-tour-cost" },
    ]}
  />;
}
