import type { Metadata } from "next";
import JournalGuideArticle from "@/components/journal/JournalGuideArticle";

export const metadata: Metadata = {
  title: "Training for Cycling in Morocco’s Atlas Mountains | Mountain Bike Morocco",
  description: "Prepare for Atlas cycling with a practical plan for endurance, climbing, technical skills, recovery and communicating your riding level.",
  alternates: { canonical: "/journal/training-for-atlas-cycling" },
  openGraph: { title: "Training for Cycling in Morocco’s Atlas Mountains", description: "A practical fitness and skills guide for riders preparing for an Atlas cycling trip.", type: "article", images: ["/images/atlas-valley-cycling-morocco.jpg"] },
};

export default function TrainingForAtlasCyclingPage() {
  return <JournalGuideArticle
    slug="training-for-atlas-cycling"
    title="Training for Cycling in Morocco’s Atlas Mountains"
    category="RIDER PREPARATION"
    readTime="6 min read"
    deck="Atlas routes can combine long climbs, loose surfaces, sustained descents and changing altitude. A useful preparation plan builds steady endurance and bike control while matching the actual itinerary you intend to ride."
    image="/images/atlas-valley-cycling-morocco.jpg"
    imageAlt="Cycling route through a valley in Morocco's Atlas Mountains"
    imageCaption="Prepare for the route’s climbing, surface and repeated riding days."
    lead="You do not need to train like a professional to enjoy an Atlas cycling holiday. You do need a realistic picture of the daily effort and enough consistent riding to feel comfortable on the bike, manage climbs at your own pace and recover for the next stage."
    ctaTitle="Find a Morocco ride that matches your preparation."
    ctaText="Share your recent riding, climbing experience and preferred daily effort. We can discuss route options and the support details to check before you choose a tour."
    sections={[
      { id: "start-with-itinerary", title: "Start with the itinerary, not a generic plan", paragraphs: ["Training should reflect the trip. A short guided ride near Marrakech asks something different from several consecutive days of mountain biking, gravel or road climbing. Review the planned distance, elevation gain, surface, technical sections, transfer time and number of riding days. These details make it easier to identify what to practise.", "Ask the organiser to describe the hardest stage and the typical day, not only the overall trip statistics. Find out whether there are rest days, shorter route options, vehicle support or sections where riders regroup. Honest information helps you prepare and choose a trip with the right level of challenge."] },
      { id: "build-endurance", title: "Build a steady endurance base", paragraphs: ["Regular, manageable riding is usually more useful than a few very hard sessions close to departure. Gradually increase time in the saddle and include rides at an easy conversational pace. If you already ride consistently, a longer weekend ride can help you practise food, hydration, clothing and pacing over several hours.", "For a multi-day tour, try a pair of back-to-back rides before travelling, with the second day kept comfortable. This gives you a sense of how your body responds to consecutive days and helps you test recovery habits. Increase duration progressively and allow rest if you feel unusually fatigued or develop pain."] , tip: { title: "Keep it progressive", text: "Build training volume over time rather than making a sudden jump in distance or intensity. A qualified coach or clinician can tailor advice if you have a health concern or injury history." } },
      { id: "practice-climbs", title: "Practise climbing and controlled descending", paragraphs: ["Atlas routes can include sustained climbs and long descents. Practise keeping a comfortable cadence on gradual climbs and changing gears before the gradient becomes difficult. Learn to pace the effort so you can continue steadily rather than using all your energy early in the day.", "On descents, work on looking ahead, braking smoothly and choosing a line that matches your skill. For mountain-bike trips, practise on terrain similar to what the organiser describes, such as loose gravel, rocky tracks or narrow trails. Do not use a trip as a reason to attempt technical features beyond your confidence."] },
      { id: "technical-skills", title: "Refresh the skills your bike style requires", paragraphs: ["Mountain bikers benefit from practising cornering, braking on loose ground, climbing traction and dismounting safely. Gravel riders can prepare for changing surfaces, steady handling and puncture repair. Road cyclists should practise sustained climbing and descending while staying aware of traffic and group-riding etiquette.", "E-MTB riders should become familiar with assistance modes, battery use and the bike’s added weight before tackling technical terrain. Pedal assistance can support a climb, but it does not replace balance, braking control or sound route choices."] },
      { id: "recovery-and-altitude", title: "Plan recovery and respect altitude", paragraphs: ["Sleep, regular meals, hydration and easy recovery movement can help you manage repeated days on the bike. Test the food and drink that work for you during training rather than making major changes on the first day of a tour. Ask what meals and water are available on the itinerary and carry appropriate personal snacks if needed.", "Some Atlas routes reach higher elevations than many riders are used to. People respond differently to altitude, and a training programme at low elevation cannot guarantee how you will feel. Ask about the route’s elevation profile and pacing, allow time to acclimatise when the itinerary provides it, and tell your guide promptly if you feel unwell. Seek medical advice before travel if you have a condition that may affect your ability to ride at altitude."] },
      { id: "final-prep", title: "A four-week preparation checklist", paragraphs: ["In the final month, focus on consistency and familiarity rather than trying to gain fitness quickly. Confirm your bike fit, check the condition of tyres and brakes, and practise with the clothing and pack you plan to use. If you are renting, ask about the model and fit in advance so you know what to expect."] , bullets: ["Ride consistently and include a longer easy ride", "Practise consecutive riding days if your tour is multi-day", "Train on comparable climbs and surfaces where safe", "Test hydration, snacks, clothing and equipment", "Confirm the itinerary’s distance, climbing and support", "Reduce training load and arrive rested rather than exhausted"] },
    ]}
    faqs={[
      { question: "How fit do I need to be for an Atlas cycling tour?", answer: "It depends on the itinerary, bike style, daily distance, climbing, surface and support. Ask for the day-by-day route profile and compare it with the rides you currently complete comfortably." },
      { question: "How should I train for several cycling days in a row?", answer: "Build consistent endurance gradually and include some back-to-back rides at a manageable pace. This helps you practise pacing and recovery without needing to simulate the entire tour." },
      { question: "Can I train at home for riding at altitude?", answer: "Fitness training does not guarantee how you will respond to altitude. Review the route elevation, allow for acclimatisation where possible and seek medical advice if you have relevant health concerns." },
      { question: "Should E-MTB riders train differently?", answer: "E-MTB riders should practise handling the bike’s weight, using assistance modes and managing battery range, while still preparing for the route’s technical terrain and repeated riding days." },
    ]}
    related={[
      { category: "ROUTE PLANNING", title: "How Difficult Is Cycling in Morocco?", text: "Learn how distance, elevation and terrain combine to shape a ride’s difficulty.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/journal/cycling-difficulty-morocco" },
      { category: "PACKING", title: "What to Pack for Cycling in Morocco", text: "Prepare clothing, protection, hydration and practical repair essentials.", image: "/images/cycling-holiday-morocco.jpg", href: "/journal/what-to-pack-cycling-morocco" },
      { category: "ATLAS MTB", title: "A Rider’s Guide to the High Atlas", text: "Explore trail surfaces, mountain routes and responsible riding practices.", image: "/images/singletrack-mtb-atlas-mountains.jpg", href: "/journal/high-atlas-mtb-guide" },
    ]}
  />;
}
