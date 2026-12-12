const images = {
  atlas: "/images/atlas-mountains-cycling-tour-morocco.jpg",
  atlasValley: "/images/atlas-berber-valley-bike.JPG",
  agafay: "/images/Desert-Agafay-Morocco.jpg",
  gravel: "/images/gravel-cycling-morocco.jpg",
  group: "/images/group-cycling-tour-morocco.jpg",
  marrakech: "/images/cycling-holiday-trip-from-marrakech.jpg",
};

export const winterCamp = {
  title: "Morocco Winter Cycling Training Camp",
  description:
    "Use Morocco’s milder winter climate as the setting for a focused cycling block. This eight-day camp format is designed for road cyclists who want several consecutive days on the bike, a progressive training rhythm and time to recover. The riding region, daily workload, accommodation, ride leadership and support vehicle are all confirmed against your group’s ability, dates and proposal before booking.",
  heroImage: images.atlas,
  overviewImage: images.atlasValley,
  finalImage: images.atlas,
  discipline: "ROAD CYCLING · WINTER TRAINING CAMP",
  facts: [
    ["Duration", "8 days / 7 nights proposed"],
    ["Region", "Anti-Atlas or another agreed base"],
    ["Focus", "Progressive winter cycling block"],
    ["Dates", "By enquiry · availability to confirm"],
    ["Riding level", "Set with the group before confirmation"],
  ],
  highlights: [
    { number: "01", title: "Train through the winter", text: "Plan a concentrated riding block in Morocco, with timing and region selected for your requested dates." },
    { number: "02", title: "Progressive ride stages", text: "Build the week around the team’s goals, experience and realistic daily workload." },
    { number: "03", title: "Make room for recovery", text: "Include an easier day or rest day where it fits the training plan." },
    { number: "04", title: "Confirm practical support", text: "Ride leadership, vehicle support, accommodation and transfers are specified in the proposal." },
  ],
  features: [
    { title: "Training-led, not one-size-fits-all", text: "Tell us whether the priority is endurance, climbing, base mileage or simply a week of consistent riding. The proposed route and pace can then be reviewed with the group." },
    { title: "A flexible route plan", text: "The exact base and roads depend on season, weather, road conditions and available services. No route or training service is included until listed in your confirmed itinerary." },
  ],
  itinerary: [
    { day: "01", title: "Arrival and camp briefing", location: "Agreed arrival airport and camp base", distance: "No scheduled ride", riding: "Welcome, bike checks and training goals", image: images.atlasValley, text: "Arrive in Morocco and transfer to the agreed base, if transfers are included in the confirmed plan. Meet the ride leader, review the week’s goals and check bicycles and equipment. The team discusses participant experience, expected pace, safety arrangements and how the training stages will be adapted to conditions.", details: ["Introductions and individual training goals", "Bike and equipment checks", "Review of the proposed week and support arrangements"] },
    { day: "02", title: "Settle into the rhythm", location: "Road route selected near the camp base", distance: "Indicative only · set for the group", elevation: "Route-dependent · confirmed before the camp", riding: "Steady endurance ride", image: images.atlas, text: "Begin with a controlled ride to understand the group’s pace and the local roads. The route can include a longer steady effort or shorter loops depending on the team’s training plan. Distance, climbing and any support stops are confirmed once the start location and current route conditions are known.", details: ["Steady group riding with agreed regroup points", "Pace and effort adjusted to the group", "Review of the next training stage"] },
    { day: "03", title: "Climbing and sustained efforts", location: "Selected Anti-Atlas or Atlas roads", distance: "Indicative only · set for the group", elevation: "Climbing profile confirmed with route", riding: "Climbing-focused training stage", image: images.atlasValley, text: "Use the day for sustained climbing and controlled efforts, with the route chosen to match the riders’ experience and goals. The final profile will account for road surface, traffic, weather and available daylight. No fixed climb or mileage is promised before the itinerary is agreed.", details: ["Ride briefing and effort plan", "Climbing sections selected for ability", "Regular regrouping and hydration breaks"] },
    { day: "04", title: "Endurance miles through the region", location: "Route confirmed for the camp", distance: "Indicative only · set for the group", elevation: "Route-dependent", riding: "Longer endurance ride, subject to the plan", image: images.gravel, text: "Build the week’s endurance with a longer ride on roads selected for the group. The stage may link open countryside, mountain foothills or quieter rural sections, depending on the chosen base. Food, water, mechanical support and vehicle assistance are only provided where explicitly included in the final arrangements.", details: ["Longer steady riding where suitable", "Planned stops agreed in advance", "Support details confirmed in the proposal"] },
    { day: "05", title: "Recovery or rest day", location: "Camp base", distance: "Rest day or optional easy spin", riding: "Recovery and equipment check", image: images.marrakech, text: "Take a planned recovery day or an optional short easy ride, according to the training goals and how the group is feeling. The day can also allow time for bike maintenance and personal recovery. Any cultural visit or additional activity is arranged only if requested and confirmed.", details: ["Recovery time", "Optional easy ride if agreed", "Bike maintenance and next-stage briefing"] },
    { day: "06", title: "Tempo and group coordination", location: "Road route selected for current conditions", distance: "Indicative only · set for the group", elevation: "Route-dependent", riding: "Tempo or pace-line work if appropriate", image: images.atlas, text: "Return to structured riding with a tempo-focused stage or another session suited to the group. The session format, duration and intensity should be agreed with the ride leader and remain appropriate to each rider’s fitness and experience. Route and support arrangements are confirmed in advance.", details: ["Agreed training focus for the day", "Group riding with clear safety communication", "Effort modified for participant ability"] },
    { day: "07", title: "Final training ride", location: "Route agreed with the group", distance: "Indicative only · set for the group", elevation: "Route-dependent", riding: "Closing ride and week review", image: images.atlasValley, text: "Complete the final ride with a route and workload that fit the week’s progression. The group can review the camp, note achievements and identify any follow-up training goals. The ride distance and climbing are set in the confirmed programme rather than assumed in advance.", details: ["Final group ride", "Closing review and feedback", "Prepare bicycles and luggage for departure"] },
    { day: "08", title: "Departure", location: "Agreed departure airport", distance: "No scheduled ride", riding: "Check-out and onward travel", image: images.marrakech, text: "Check out and travel onward according to your arrangements. Airport transfers, luggage handling and any extra nights are included only if listed in the confirmed proposal.", details: ["Check-out", "Departure transfer if confirmed", "End of camp"] },
  ],
  inclusions: ["Camp planning based on the agreed training goals and participant information", "A written itinerary showing confirmed routes, distances and elevation where available", "Ride leader, support vehicle, accommodation, meals and transfers only when itemised in the final proposal"],
  exclusions: ["Flights and travel to Morocco", "Bicycle hire, insurance and personal cycling equipment unless specifically confirmed", "Accommodation, meals, transfers, support or coaching not itemised in the final proposal", "Personal expenses and services not listed in the confirmed arrangements"],
  preparation: [
    { title: "Share your training background", text: "Provide recent riding volume, climbing experience, preferred pace and any goals so the proposed workload can be assessed." },
    { title: "Bring a road-ready bicycle", text: "Confirm bike transport or rental availability before booking travel. Bring suitable spares, kit and clothing for changing winter conditions." },
    { title: "Plan for variable weather", text: "Temperatures and conditions can vary by altitude and region. Pack layers, rain and wind protection, lights and sun protection as appropriate." },
    { title: "Confirm support in writing", text: "Check which services, route support, accommodation, meals and transfers are actually included in the final camp proposal." },
  ],
  faqs: [
    { q: "Is this a confirmed scheduled camp?", a: "This page describes a camp format, not a published departure. Dates, minimum group size, availability and final services must be confirmed directly." },
    { q: "Where does the winter camp take place?", a: "The Anti-Atlas is one possible winter base, but the exact region and start point are chosen around dates, road conditions and the group’s goals." },
    { q: "Are daily distances and elevation fixed?", a: "No. The stage metrics are agreed after the group’s ability, chosen base and current route conditions are reviewed. They will be shown in the confirmed itinerary." },
    { q: "Does the camp include coaching or a support vehicle?", a: "Those services are not guaranteed by this page. Tell us what the group needs; the proposal will state whether ride leadership, coaching or vehicle support is available and included." },
    { q: "Can the camp suit different fitness levels?", a: "Tell us about the riders and their training goals. We can discuss whether the group can ride together or whether separate pace groups and support arrangements are needed." },
  ],
  relatedEvents: [
    { category: "CYCLING TRAINING CAMP", title: "Morocco Cycling Training Camp", text: "Discuss a multi-day training block for your team in a region selected for your dates and riding style.", image: images.group, href: "/events/morocco-cycling-training-camp", duration: "Custom multi-day", location: "Morocco" },
    { category: "ROAD CYCLING EVENT", title: "Atlantic Coast Cycling Weekend", text: "Explore a group cycling weekend on Morocco’s Atlantic Coast.", image: images.gravel, href: "/events/atlantic-coast-cycling-weekend", duration: "3 days", location: "Atlantic Coast" },
    { category: "CYCLING RETREAT", title: "Marrakech One-Day Cycling Retreat", text: "Plan a one-day guided ride and retreat-style escape near Marrakech.", image: images.marrakech, href: "/events/marrakech-cycling-retreat-one-day", duration: "1 day", location: "Marrakech" },
  ],
};

export const marrakechRetreat = {
  title: "Marrakech One-Day Cycling Retreat",
  description:
    "Make space for a day of cycling and a change of pace near Marrakech. This private retreat-style format starts with a guided ride planned around your preferred bike style, experience and available time. The route, meeting point, distance, elevation and any accommodation, wellness or dining extras are discussed and confirmed before booking; they are not automatically included.",
  heroImage: images.marrakech,
  overviewImage: images.atlasValley,
  finalImage: images.marrakech,
  discipline: "MARRAKECH · ONE-DAY CYCLING RETREAT",
  facts: [["Duration", "1 day"], ["Base", "Marrakech · meeting point by arrangement"], ["Ride style", "MTB, E-MTB, gravel or road where suitable"], ["Dates", "Private dates by enquiry"]],
  highlights: [
    { number: "01", title: "A day away from the usual routine", text: "Set aside a day for a guided ride in or around Marrakech." },
    { number: "02", title: "Choose a suitable ride style", text: "Discuss MTB, e-MTB, gravel or road options based on route suitability and availability." },
    { number: "03", title: "A flexible pace", text: "Share your experience and preferred effort so the proposed ride can be reviewed for your group." },
    { number: "04", title: "Optional retreat extras", text: "Ask about add-ons; accommodation, wellness services and meals are only included if confirmed in writing." },
  ],
  features: [
    { title: "Designed around your day", text: "The schedule can be discussed around your arrival time, riding preferences and how much time you have. A final plan depends on availability and current conditions." },
    { title: "Know what is included", text: "The word retreat describes the relaxed day format. It does not promise a spa, yoga session, meal, accommodation or other service unless that item appears in your confirmed proposal." },
  ],
  itinerary: [
    { day: "01", title: "Meet and prepare for the ride", location: "Marrakech meeting point confirmed after enquiry", distance: "Not set until route selection", riding: "Welcome, equipment check and route briefing", image: images.marrakech, text: "Meet at the agreed location and review the route, expected conditions, riding style and timing. Confirm bicycle fit and equipment before departure. Bike hire, transfers and luggage storage are available only if specifically arranged and confirmed.", details: ["Confirm route and meeting point", "Review rider experience and equipment", "Agree regrouping and safety arrangements"] },
    { day: "01", title: "Guided cycling near Marrakech", location: "Route selected for your cycling style", distance: "Route-dependent · confirmed before booking", elevation: "Route-dependent · confirmed before booking", riding: "Guided ride at an agreed pace", image: images.atlasValley, text: "Ride a route chosen for the group and the selected cycling discipline. The surroundings may include countryside, foothills or another suitable nearby area; the exact ride is not fixed until the route and conditions are checked. Distance, elevation, support and refreshment stops are stated in the final plan.", details: ["Guided ride on the confirmed route", "Pace and stops agreed for the group", "Distance and climbing provided in advance"] },
    { day: "01", title: "Wind down and close the day", location: "Marrakech or agreed finish point", distance: "No additional ride unless requested", riding: "Optional downtime or agreed add-on", image: images.agafay, text: "Finish at the agreed point and take time to unwind. You can ask about a meal, accommodation or wellness activity when enquiring; these are optional planning requests and are not included unless explicitly listed in the proposal. Confirm onward transport and timing before the day begins.", details: ["Return to the agreed finish point", "Optional extras only by prior arrangement", "Confirm onward transport independently unless included"] },
  ],
  inclusions: ["Enquiry review and proposed ride plan", "Guiding, bicycle, transfers, refreshments or other services only when listed in the confirmed plan"],
  exclusions: ["Accommodation, spa or wellness services, meals and drinks unless confirmed", "Bike hire, transfers and luggage handling unless confirmed", "Travel insurance and personal cycling equipment", "Any service not expressly listed in the agreed itinerary"],
  preparation: [
    { title: "Tell us how you ride", text: "Share your cycling experience, preferred bike style, fitness and any access or equipment needs." },
    { title: "Confirm the route before booking", text: "Ask for the expected distance, climbing, surface and difficulty once the ride area is selected." },
    { title: "Bring ride essentials", text: "Pack a helmet, suitable clothing, water and personal items. Confirm whether a bike or equipment can be arranged." },
    { title: "Ask about extras early", text: "If you want accommodation, a meal, wellness activity or transfer, ask in advance so availability and cost can be confirmed." },
  ],
  faqs: [
    { q: "Is this a one-day cycling tour?", a: "It is a one-day private cycling format near Marrakech. The final ride, meeting point and schedule are planned after an enquiry." },
    { q: "What does ‘retreat’ include?", a: "It describes a relaxed day built around cycling. Spa treatments, yoga, meals, accommodation or transfers are not included unless the proposal specifically lists them." },
    { q: "How far will we ride?", a: "Distance and elevation depend on the selected route, bike style, conditions and group ability. We confirm the proposed metrics before booking." },
    { q: "Can I choose MTB, e-MTB, gravel or road?", a: "Tell us your preferred style. We will discuss suitable routes and confirm which options are available for your date." },
    { q: "Can this be arranged for a couple or a small group?", a: "Yes, you can enquire for a private group. Share the number of riders, date and experience so availability and arrangements can be reviewed." },
  ],
  relatedEvents: [
    { category: "DESERT CYCLING EVENT", title: "Agafay Desert Cycling Challenge", text: "Explore a guided off-road event in the rocky landscape near Marrakech.", image: images.agafay, href: "/events/agafay-desert-cycling-challenge", duration: "1 day", location: "Agafay" },
    { category: "WINTER TRAINING CAMP", title: "Morocco Winter Cycling Training Camp", text: "Plan an eight-day winter riding block with progressive stages and recovery planning.", image: images.atlas, href: "/events/winter-cycling-training-camp", duration: "8 days", location: "Anti-Atlas or agreed base" },
    { category: "GROUP CYCLING EVENT", title: "Private Group or Team Cycling Event", text: "Plan a cycling event around your club, friends or team.", image: images.group, href: "/events/private-group-team-cycling-event", duration: "Custom", location: "Morocco" },
  ],
};

export const moroccoTrainingCamp = {
  title: "Morocco Cycling Training Camp",
  description:
    "Bring your club or team to Morocco for a multi-day cycling training block shaped around your discipline and goals. Choose a suitable region, then work through route options, daily workload, accommodation and support needs with the team. This is an enquiry-led camp concept rather than a fixed departure: dates, training services and all inclusions must be confirmed in a written proposal.",
  heroImage: images.group,
  overviewImage: images.atlas,
  finalImage: images.group,
  discipline: "MOROCCO · TEAM CYCLING TRAINING CAMP",
  facts: [["Duration", "Custom multi-day"], ["Region", "Selected with your team"], ["Disciplines", "Road, gravel, MTB or E-MTB"], ["Dates", "By enquiry · subject to availability"]],
  highlights: [
    { number: "01", title: "Choose your training focus", text: "Discuss endurance, climbing, mixed terrain or a team riding block." },
    { number: "02", title: "Select a suitable region", text: "Review route options against season, conditions, rider level and logistics." },
    { number: "03", title: "Build a workable camp schedule", text: "Set stage length, recovery time and group pace for the riders attending." },
    { number: "04", title: "Agree support and logistics", text: "Confirm guiding, vehicle, accommodation, meals and bike services in writing." },
  ],
  features: [
    { title: "For clubs, teams and training groups", text: "Share your group size, disciplines, dates and training goals. The programme can then be assessed for route suitability and available local services." },
    { title: "Route metrics are confirmed per camp", text: "Daily kilometres and elevation depend on the selected region and route. The final itinerary will specify the agreed stages; illustrative values are not presented as confirmed facts here." },
  ],
  itinerary: [
    { day: "01", title: "Arrive and set camp objectives", location: "Agreed arrival point and base", distance: "No scheduled ride", riding: "Briefing and equipment preparation", image: images.marrakech, text: "Arrive and settle into the agreed base. The team reviews the camp objectives, rider experience, equipment, route options, safety procedures and available support. Any transfer or accommodation arrangements are included only if listed in the confirmed proposal.", details: ["Introductions and training priorities", "Equipment and bike checks", "Review of confirmed services and route plan"] },
    { day: "02", title: "Baseline group ride", location: "First route selected for the group", distance: "Confirmed in the final itinerary", elevation: "Confirmed in the final itinerary", riding: "Steady ride to assess pace and route suitability", image: images.atlasValley, text: "Start with a controlled group ride that lets the riders and organisers assess pace, terrain and practical timing. Route length and climbing are chosen only after the region and group profile are confirmed. This stage can help inform the remaining training days.", details: ["Ride briefing and route review", "Controlled group pace", "Adjust the programme if conditions require"] },
    { day: "03", title: "Main training stage", location: "Route confirmed for the selected discipline", distance: "Confirmed in the final itinerary", elevation: "Confirmed in the final itinerary", riding: "Training session matched to the camp goal", image: images.atlas, text: "Complete the first main training stage. Depending on the chosen discipline, this could focus on road endurance, gravel distance, MTB trail riding or e-MTB route skills. The precise session, technical demands and support must be described in the confirmed camp plan.", details: ["Discipline-specific ride", "Agreed regroup and support points", "Workload set for participant ability"] },
    { day: "04", title: "Recovery and optional skills work", location: "Camp base or nearby suitable area", distance: "Rest or easy session", riding: "Recovery, maintenance or optional skills practice", image: images.gravel, text: "Use a lighter day to recover, maintain bikes or practise skills if suitable facilities and guidance are available. Any coaching or skills instruction is an optional service and must be agreed in advance; it is not automatically included in this camp format.", details: ["Recovery time", "Optional easy spin or skills session if agreed", "Equipment check and briefing"] },
    { day: "05", title: "Build the training block", location: "Second route confirmed with the group", distance: "Confirmed in the final itinerary", elevation: "Confirmed in the final itinerary", riding: "Progressive ride based on the agreed goals", image: images.atlasValley, text: "Return to a progressive ride selected for the group’s goals and current conditions. The stage may focus on climbing, sustained endurance, technical trails or mixed surfaces. Route difficulty and distance are documented before the camp is confirmed.", details: ["Training focus agreed in the programme", "Pacing and stops suitable to riders", "Support details verified before departure"] },
    { day: "06", title: "Final ride and camp review", location: "Agreed closing route", distance: "Confirmed in the final itinerary", elevation: "Confirmed in the final itinerary", riding: "Closing group ride and feedback", image: images.group, text: "Finish the riding block with a suitable closing route and review the camp experience with the group. For longer camps, the schedule can include further training or recovery days; the number and format are set in the custom itinerary.", details: ["Closing ride", "Camp feedback and next steps", "Prepare equipment and travel arrangements"] },
    { day: "07", title: "Departure or optional extra day", location: "Agreed departure point", distance: "No scheduled ride", riding: "Departure according to confirmed plan", image: images.marrakech, text: "Depart from the agreed location or add an extra day if requested and available. Transfers, extra nights and luggage services must be confirmed in the proposal.", details: ["Check-out", "Transfer only if confirmed", "End of the agreed camp programme"] },
  ],
  inclusions: ["Discussion of the team’s goals and candidate camp format", "Proposed itinerary with confirmed route details once agreed", "Guiding, coaching, vehicle support, accommodation, meals, transfers and bike services only if individually listed in the final proposal"],
  exclusions: ["Flights and travel to Morocco", "Coaching, support vehicle, guide, accommodation, meals, transfers and bike services unless confirmed", "Insurance and personal riding equipment", "Any service or activity not expressly included in the written proposal"],
  preparation: [
    { title: "Send the team profile", text: "Include group size, riding disciplines, experience, typical training volume and any separate ability groups." },
    { title: "Define your objectives", text: "Tell us what the camp should focus on and how many riding and recovery days you want." },
    { title: "Confirm equipment and support", text: "List bike transport, rentals, mechanical support, vehicle support and accommodation needs for the proposal." },
    { title: "Review conditions and route details", text: "Confirm route surfaces, daily distance, climbing, weather considerations and safety arrangements before travel." },
  ],
  faqs: [
    { q: "Is this a fixed training camp with scheduled dates?", a: "No dates are published on this page. It is a custom camp format; availability and dates must be confirmed after enquiry." },
    { q: "Which cycling disciplines can take part?", a: "The enquiry can cover road, gravel, mountain biking or e-MTB. We will assess route and service suitability for the selected discipline." },
    { q: "Can you provide a coach or training plan?", a: "Coaching and formal training plans are not guaranteed. State your needs in the enquiry so available services can be discussed and explicitly confirmed." },
    { q: "How many days should our camp last?", a: "The duration is flexible. Share your available dates, goals and desired number of riding and recovery days so a practical proposal can be considered." },
    { q: "When will we receive the distance and elevation figures?", a: "The proposed stage metrics are provided after the region and routes are reviewed. They are confirmed in the itinerary before you make travel arrangements." },
  ],
  relatedEvents: [
    { category: "WINTER TRAINING CAMP", title: "Morocco Winter Cycling Training Camp", text: "Explore an eight-day winter riding format with progressive stages and recovery planning.", image: images.atlas, href: "/events/winter-cycling-training-camp", duration: "8 days", location: "Anti-Atlas or agreed base" },
    { category: "MTB GROUP EVENT", title: "Atlas Mountains MTB Gathering", text: "Plan a group mountain-bike weekend among High Atlas trails and villages.", image: images.atlasValley, href: "/events/atlas-mountains-mtb-gathering", duration: "3 days", location: "High Atlas" },
    { category: "CYCLING RETREAT", title: "Marrakech One-Day Cycling Retreat", text: "Take a day to ride near Marrakech at a pace suited to your group.", image: images.marrakech, href: "/events/marrakech-cycling-retreat-one-day", duration: "1 day", location: "Marrakech" },
  ],
};
