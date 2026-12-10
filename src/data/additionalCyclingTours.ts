export type TourStage = {
  day: number;
  title: string;
  route: string;
  distanceKm: number;
  ascentM: number;
  description: string;
  dailyPlan: string[];
  activity?: string;
};

export type TourDetail = {
  href: string;
  title: string;
  duration: string;
  destination: string;
  cyclingType: string;
  level: string;
  category: string;
  image: string;
  lead: string;
  overview: string[];
  highlights: { title: string; text: string }[];
  stages: TourStage[];
};

type StageRow = [string, string, number, number, string, string?, string[]?];

const tourSlugs: Record<string, string> = {
  "2-Day Atlas Mountains MTB Tour": "2-day-atlas-mountains-mtb-tour",
  "Atlas Biking Expedition 3-Day": "atlas-biking-expedition-3-day",
  "Imlil Enduro Biking Day Tour": "imlil-enduro-biking-day-tour",
  "8-Day Atlas Mountains MTB Tour": "8-day-atlas-mountains-mtb-tour",
  "6-Day e-Bike Tour in the Atlas Mountains": "6-day-ebike-tour-atlas-mountains",
  "8-Day Luxury Mountain Bike Morocco": "8-day-luxury-mountain-bike-morocco",
  "Marrakech to Essaouira Gravel Bike Tour – 5 Days": "marrakech-to-essaouira-gravel-bike-tour-5-day",
  "Anti-Atlas Gravel Tour: Tafraoute to Legzira – 5 Days": "anti-atlas-gravel-tour-tafraoute-to-legzira-5-day",
  "6-Day Gravel Bike Tour: Marrakech to Taroudant": "6-day-gravel-bike-tour-marrakech-to-taroudant",
  "8-Day Gravel Cycling Tour: Atlas to Desert": "8-day-gravel-cycling-tour-atlas-to-desert",
  "11-Day Morocco Gravel Cycling Tour": "11-day-morocco-gravel-cycling-tour",
  "7-Day Hike & Bike Morocco": "7-day-hike-and-bike-morocco",
  "Hike & Bike: Toubkal & Agafay": "hike-bike-toubkal-agafay-8-day",
  "Caravan Road Gravel Bike Tour": "caravan-road-gravel-bike-tour-8-day",
  "Enduro: 3-Day Atlas Descent": "enduro-3-day-atlas-descent",
  "5-Day Atlas Villages by E-Bike": "5-day-atlas-villages-by-ebike",
};

function tour(
  title: string,
  duration: string,
  destination: string,
  cyclingType: string,
  level: string,
  category: string,
  image: string,
  lead: string,
  overview: string[],
  highlights: string[],
  rows: StageRow[],
): TourDetail {
  const stages: TourStage[] = rows.map(([title, route, distanceKm, ascentM, originalDescription, activity, customDailyPlan], index) => {
    const routePoints = route.split(" · ");
    const start = routePoints[0] || destination;
    const finish = routePoints[routePoints.length - 1] || destination;
    const ridingNotes = cyclingType.toLowerCase().includes("e-mtb") || cyclingType.toLowerCase().includes("electric")
      ? "Check battery range, assistance settings and charging arrangements before setting out."
      : cyclingType.toLowerCase().includes("gravel")
        ? "Review the planned surface mix, tyre setup, water points and support access before setting out."
        : cyclingType.toLowerCase().includes("hiking")
          ? "Confirm the balance of walking and riding, footwear and transfer arrangements with the guide."
          : "Review the trail conditions, bike setup and technical sections with the guide before setting out.";
    const generatedDailyPlan = distanceKm === 0
      ? [
          `Meet or travel from ${start}; use the day for arrival, bike preparation or the transfer shown in the route.`,
          "No riding distance or climbing is included in this day’s estimate.",
          "Review equipment, timing, meals and overnight arrangements against the confirmed trip proposal.",
        ]
      : [
          `Follow the planned stage from ${start} toward ${finish}, using the route points listed above.`,
          `Indicative riding target: about ${distanceKm} km and ${ascentM} m of ascent; allow time for climbs, descents and regrouping.`,
          ridingNotes,
          "Water, meal and rest stops depend on the final route and are agreed with the guide before departure.",
        ];
    const detailParagraph = distanceKm === 0 && ascentM > 0
      ? `This is a walking-focused stage rather than a cycling day. The listed ${ascentM} m ascent is an indicative walking figure; confirm the route, timing and support arrangements with the guide.`
      : distanceKm === 0
        ? `Use this day for arrival, a transfer or departure as described in the itinerary. No cycling distance or ascent is included in the estimate; confirm timing, meals and accommodation in the final proposal.`
      : `Start from ${start} and follow the stage toward ${finish}, with the guide setting a steady pace and regrouping points along the way. Allow time for water and meal stops as arranged for the final route. The estimated ${distanceKm} km and ${ascentM} m of ascent are planning figures; the exact track and stage length should be confirmed before travel.`;
    const dailyPlan = customDailyPlan?.length ? customDailyPlan : generatedDailyPlan;
    return {
      day: index + 1,
      title,
      route,
      distanceKm,
      ascentM,
      description: `${originalDescription} ${detailParagraph}`,
      dailyPlan,
      ...(activity ? { activity } : {}),
    };
  });
  const totalDistance = stages.reduce((sum, stage) => sum + stage.distanceKm, 0);
  const totalAscent = stages.reduce((sum, stage) => sum + stage.ascentM, 0);
  const longOverview = [
    ...overview,
    `${title} is a private guided ${cyclingType.toLowerCase()} journey in ${destination}. The proposed programme is designed to help riders explore the area at a considered pace, with daily stages shaped around the group's experience, preferred riding style and the route conditions at the time of travel.`,
    `Across the listed riding days, the current itinerary outline covers approximately ${totalDistance} km and ${totalAscent} m of ascent. These figures are useful for comparing the trip with your goals, but they remain estimates until the route, trail access and support plan are confirmed for your dates.`,
    `Before booking, discuss the exact daily routes, bike and equipment requirements, group size, accommodation, meals, transfers and on-route support. The final written itinerary should confirm the services included and any changes to the proposed distances or elevation.`
  ];
  const longHighlights = highlights.map((highlight, index) => ({
    title: highlight,
    text: [
      `Explore selected routes in ${destination}, with the daily pace planned around the group and the conditions.`,
      `Connect the landscapes and places named in the itinerary, with time for planned regrouping and local stops.`,
      `Discuss route choice, dates and support arrangements to suit your group's experience and preferences.`,
      `Confirm the day-by-day distance, elevation, equipment and services in the final trip proposal.`,
    ][index % 4],
  }));
  return { href: `/cycling-trips/trip/${tourSlugs[title]}`, title, duration, destination, cyclingType, level, category, image, lead, overview: longOverview, highlights: longHighlights, stages };
}

export const additionalCyclingTours = {
  atlasMtb2Day: tour(
    "2-Day Atlas Mountains MTB Tour", "2 days", "High Atlas Mountains near Marrakech", "Mountain bike", "Intermediate", "MTB ADVENTURE", "/images/atlas-mountains-cycling-tour-morocco.jpg",
    "Two days of Atlas trails, village tracks and mountain views.",
    ["Leave Marrakech for the High Atlas and ride a compact introduction to the region’s mountain paths and rural landscapes.", "Continue on a second guided stage through valleys and Amazigh villages before returning to Marrakech. The exact trail choice is confirmed to match the group."],
    ["Ride mountain tracks and natural trails", "Explore Atlas villages and valley scenery", "Choose a private pace and suitable route", "Two guided riding days from Marrakech"],
    [
      ["Marrakech to Imlil and first Atlas ride", "Marrakech · Imlil · Tamatert", 28, 650, "Transfer into the mountains, check the bikes and ride a first loop above Imlil. Follow village paths and rocky tracks, with stops for views across the valley before settling into local accommodation."],
      ["Imlil trails and return to Marrakech", "Imlil · Azzaden foothills · Marrakech", 32, 720, "Ride a second route through mountain settlements and foothill terrain. After lunch, transfer back to Marrakech; the final trail and ride distance are agreed around conditions and ability."],
    ],
  ),
  atlasExpedition3Day: tour(
    "Atlas Biking Expedition 3-Day", "3 days", "High Atlas Mountains, Morocco", "Mountain bike", "Intermediate to experienced", "MTB ADVENTURE", "/images/singletrack-mtb-atlas-mountains.jpg",
    "A three-day mountain-bike journey through Atlas valleys and high trails.",
    ["Ride three stages linking mountain villages, passes and changing High Atlas terrain.", "Daily routes are planned with local guidance and adjusted to the group’s experience, weather and trail access."],
    ["Three varied days of Atlas riding", "Connect passes, valleys and villages", "Local guide and route planning", "Indicative daily distance and ascent included"],
    [
      ["Marrakech to Imlil via the foothills", "Marrakech · Asni · Imlil", 30, 600, "Travel from Marrakech and begin with a warm-up ride on valley roads and village tracks. Build into the mountain terrain gradually and review the next day’s route with the guide."],
      ["Imlil and the high valley trails", "Imlil · Tamatert · Tachedirt", 38, 1050, "Climb toward the high villages on rocky paths and mountain tracks, then descend through the valley. Take breaks at agreed points and adapt technical sections to the group."],
      ["Azzaden foothills and Marrakech", "Imlil · Azzaden · Marrakech", 34, 850, "Ride a final loop through cultivated terraces and foothill trails before transferring back to Marrakech. The route may be shortened or extended to suit conditions."],
    ],
  ),
  imlilEnduroDay: tour(
    "Imlil Enduro Biking Day Tour", "1 day", "Imlil and the High Atlas", "Enduro mountain bike", "Advanced", "MTB ADVENTURE", "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    "A full day of guided enduro riding in the mountain terrain around Imlil.",
    ["Ride selected enduro lines and natural trails around Imlil with a local guide.", "The day is shaped around trail conditions, rider confidence and available uplift or transfer support."],
    ["Natural enduro trails near Imlil", "Technical descents with local guidance", "Route choice matched to the group", "A full day from Marrakech or Imlil"],
    [
      ["Guided enduro trails above Imlil", "Marrakech · Imlil · Tamatert trails", 26, 850, "Transfer from Marrakech to Imlil, check the bike and protective equipment, then ride selected natural singletrack and technical descents. The guide chooses suitable lines for the group and current conditions, with breaks and a return transfer arranged around the day."],
    ],
  ),
  atlasMtb8Day: tour(
    "8-Day Atlas Mountains MTB Tour", "8 days", "High Atlas Mountains, Morocco", "Mountain bike", "Experienced", "MTB ADVENTURE", "/images/atlas-mountains-cycling-tour-morocco.jpg",
    "A week of mountain biking between Atlas passes, valleys and remote villages.",
    ["Travel from Marrakech into the High Atlas for a multi-day route through mountain landscapes and rural communities.", "The suggested programme balances riding days with transfers and recovery. Trail access, accommodation and exact daily routes are confirmed before departure."],
    ["Explore several Atlas riding areas", "Ride a mix of mountain tracks and natural trail", "Daily stages planned with local support", "Private dates and pace can be discussed"],
    [
      ["Arrive in Marrakech", "Marrakech", 0, 0, "Meet the team, review the programme and check bike fit and equipment. Use the day to recover from travel and prepare for the mountain stages."],
      ["Marrakech to Imlil warm-up", "Marrakech · Asni · Imlil", 28, 600, "Transfer toward Imlil and ride a first warm-up loop on valley tracks, passing terraced fields and village lanes."],
      ["Tamatert and Tachedirt", "Imlil · Tamatert · Tachedirt", 38, 1050, "Climb toward the high villages and descend on rocky mountain tracks. The guide sets the pace and selects manageable technical sections."],
      ["Azzaden Valley traverse", "Imlil · Azzaden Valley", 35, 900, "Ride between villages and cultivated terraces in the Azzaden area, with a mix of steady climbing and varied descent terrain."],
      ["Ouirgane foothill trails", "Azzaden · Ouirgane", 40, 750, "Link mountain paths and quieter rural tracks toward Ouirgane, stopping for views and refreshments along the way."],
      ["Ouirgane and Amizmiz routes", "Ouirgane · Amizmiz", 42, 850, "Ride through changing foothill terrain and village routes. Route length is adjusted for group pace and current trail conditions."],
      ["Final Atlas ride and return", "Amizmiz · Atlas foothills · Marrakech", 30, 500, "Complete a final scenic ride before transferring to Marrakech. The final stage is selected to suit the group’s energy and travel schedule."],
      ["Departure from Marrakech", "Marrakech", 0, 0, "Depart after breakfast or extend your stay in Marrakech. Airport transfers are included only if specified in the confirmed proposal."],
    ],
  ),
  atlasEbikes6Day: tour(
    "6-Day e-Bike Tour in the Atlas Mountains", "6 days", "High Atlas Mountains, Morocco", "E-MTB / electric mountain bike", "Flexible, route dependent", "E-MTB EXPERIENCE", "/images/eBike-tour-atlas-mountains-morocco.jpg",
    "Six days exploring Atlas valleys and mountain tracks with electric assistance.",
    ["Discover mountain villages, valley tracks and rewarding climbs on an electric mountain bike.", "Battery range, charging opportunities, daily ascent and support are checked as part of the route plan."],
    ["Electric-assisted Atlas climbs", "Ride through valleys and mountain villages", "Battery plan matched to daily routes", "Private itinerary and pace"],
    [
      ["Marrakech arrival and bike briefing", "Marrakech", 0, 0, "Meet the team and review e-bike fit, battery care and the proposed route. Prepare for the transfer into the mountains."],
      ["Marrakech to Imlil valley ride", "Marrakech · Asni · Imlil", 32, 700, "Transfer to the Atlas foothills and ride a first valley stage. Use assistance conservatively while learning the bike and checking charging arrangements."],
      ["Tamatert and high villages", "Imlil · Tamatert · Tachedirt", 38, 1050, "Climb toward high villages on mountain roads and tracks, then descend into the valley. The guide plans battery use around the day’s terrain."],
      ["Azzaden Valley by e-bike", "Imlil · Azzaden Valley", 42, 950, "Ride through cultivated terraces and village tracks in the Azzaden area, with breaks and charging planned where practical."],
      ["Ouirgane mountain foothills", "Azzaden · Ouirgane", 40, 800, "Connect foothill routes and quieter mountain tracks toward Ouirgane. The route can be shortened if battery range or conditions require it."],
      ["Final ride and return to Marrakech", "Ouirgane · Atlas foothills · Marrakech", 30, 550, "Enjoy a final guided ride before transferring back to Marrakech. Confirm battery, bike return and transfer arrangements with the team."],
    ],
  ),
  luxuryMtb8Day: tour(
    "8-Day Luxury Mountain Bike Morocco", "8 days", "High Atlas Mountains and Marrakech", "Luxury mountain bike tour", "Intermediate, tailored to the group", "LUXURY MTB ADVENTURE", "/images/morocco-luxury-bike-tour.jpg",
    "A private Atlas mountain-bike holiday with carefully planned comfort and support.",
    ["Combine guided mountain biking with private transfers, handpicked stays and time to enjoy Morocco beyond the trails.", "Accommodation category, meals, bike support and luggage transfers are agreed in the tour proposal."],
    ["Private guided mountain-bike stages", "Comfort-led stays and transfers by arrangement", "Ride the Atlas at your preferred pace", "Time for Marrakech and local experiences"],
    [
      ["Arrive in Marrakech", "Marrakech", 0, 0, "Private arrival transfer and hotel check-in, followed by a relaxed briefing about the week and bike arrangements."],
      ["Marrakech to Imlil", "Marrakech · Asni · Imlil", 26, 500, "Travel into the Atlas and complete a gentle introductory ride on village paths and valley tracks."],
      ["Tamatert and Tachedirt trails", "Imlil · Tamatert · Tachedirt", 35, 900, "Ride a scenic mountain loop with a steady climb and rewarding descent. Choose a more technical or relaxed trail option with the guide."],
      ["Azzaden Valley ride", "Imlil · Azzaden", 32, 750, "Explore village tracks, terraces and mountain scenery. Enjoy a locally arranged lunch stop before continuing to the overnight stay."],
      ["Ouirgane and foothill routes", "Azzaden · Ouirgane", 36, 650, "Transfer or ride between areas according to the confirmed plan, then explore quieter foothill tracks and rural lanes."],
      ["Amizmiz mountain stage", "Ouirgane · Amizmiz", 38, 800, "Ride a longer stage through foothill terrain with support and refreshments planned around the group’s preferences."],
      ["Final Atlas ride and Marrakech", "Amizmiz · Marrakech", 24, 400, "Complete a shorter final ride before returning to Marrakech for a comfortable evening and time to explore the city."],
      ["Departure", "Marrakech", 0, 0, "Enjoy breakfast and depart according to your flight schedule. Transfer timing is coordinated if listed in your final proposal."],
    ],
  ),
  marrakechEssaouiraGravel5Day: tour(
    "Marrakech to Essaouira Gravel Bike Tour – 5 Days", "5 days", "Marrakech to Essaouira and the Atlantic coast", "Gravel cycling", "Intermediate", "GRAVEL CYCLING", "/images/gravel-adventure-bike-morocco.jpg",
    "Ride west from Marrakech across foothill tracks and open countryside to the Atlantic.",
    ["Follow a proposed five-day gravel route from Marrakech toward Essaouira, linking quiet roads, rural tracks and coastal scenery.", "Surface mix and daily mileage should be confirmed for your bicycle, tyres, season and preferred pace."],
    ["Ride from Marrakech toward the Atlantic", "Mix quiet roads and suitable gravel tracks", "Discover rural villages and changing landscapes", "Finish in Essaouira"],
    [
      ["Marrakech and bike preparation", "Marrakech", 0, 0, "Meet the guide, check the bike and review the route, water plan and luggage arrangements before the first ride."],
      ["Marrakech to Chichaoua countryside", "Marrakech · Sidi Mokhtar · Chichaoua", 72, 650, "Leave the city on quieter roads and tracks through agricultural landscapes. Take a supported lunch stop and settle into the gravel rhythm."],
      ["Chichaoua to rural Haha country", "Chichaoua · Meskala hinterland", 78, 850, "Continue west through rolling countryside and village routes. The guide selects suitable surfaces and avoids rough sections unsuited to the group’s setup."],
      ["Haha country to Essaouira", "Meskala · Essaouira", 68, 550, "Ride toward the Atlantic through argan country and rural lanes, finishing near Essaouira. Wind and surface conditions can affect the route choice."],
      ["Essaouira coastal ride and departure", "Essaouira · Atlantic coast", 35, 300, "Enjoy a shorter coastal ride or free time in Essaouira before departure. The day’s cycling can be adjusted to travel plans."],
    ],
  ),
  antiAtlasGravel5Day: tour(
    "Anti-Atlas Gravel Tour: Tafraoute to Legzira – 5 Days", "5 days", "Tafraoute, Anti-Atlas and Legzira", "Gravel cycling", "Experienced", "GRAVEL CYCLING", "/images/anti-atlas-cycling-tour.jpg",
    "Cross the Anti-Atlas on remote gravel roads from Tafraoute toward the Atlantic coast.",
    ["Ride through granite landscapes, mountain villages and open southern valleys on a proposed five-day route.", "The exact finish, daily surfaces and support plan are confirmed against seasonal conditions and the group’s equipment."],
    ["Start among Tafraoute’s granite formations", "Ride remote Anti-Atlas roads and tracks", "Cross changing mountain and desert scenery", "Finish toward the Legzira coast"],
    [
      ["Arrive in Tafraoute", "Agadir · Tafraoute", 0, 0, "Transfer to Tafraoute, check the gravel bikes and review the week’s route, water and luggage plan."],
      ["Tafraoute granite loop", "Tafraoute · Ameln Valley", 58, 850, "Ride from town into the Ameln Valley and around the granite hills, combining quiet paved sections and suitable gravel tracks."],
      ["Tafraoute to Aït Baha region", "Tafraoute · Tizourgane · Aït Baha", 76, 1200, "Cross remote Anti-Atlas terrain on a longer stage. The route links small settlements and high viewpoints with planned resupply stops."],
      ["Aït Baha toward the coast", "Aït Baha · Chtouka hinterland", 82, 900, "Continue west across rolling country toward the coastal plain, choosing road and gravel sections according to weather and surface conditions."],
      ["Legzira coast and departure", "Sidi Ifni · Legzira", 42, 350, "Finish with a coastal stage toward Legzira and the Atlantic. Allow time for transfers and the agreed end-of-tour arrangements."],
    ],
  ),
  marrakechTaroudantGravel6Day: tour(
    "6-Day Gravel Bike Tour: Marrakech to Taroudant", "6 days", "Marrakech, High Atlas foothills and Taroudant", "Gravel cycling", "Intermediate to experienced", "GRAVEL CYCLING", "/images/south-morocco-cycling-trips.jpg",
    "A six-day gravel journey from Marrakech through the Atlas foothills to Taroudant.",
    ["Connect quieter roads, gravel tracks and southern valleys as the route leaves Marrakech for Taroudant.", "Daily distances and surface choices are indicative and depend on the final route file and seasonal access."],
    ["Ride south from Marrakech", "Cross Atlas foothill landscapes", "Visit rural villages and valley towns", "Finish in historic Taroudant"],
    [
      ["Marrakech arrival and preparation", "Marrakech", 0, 0, "Meet the team, check bike and luggage, and review the proposed route and support arrangements."],
      ["Marrakech to foothill villages", "Marrakech · Tahannaout · Asni area", 65, 700, "Leave Marrakech on quieter roads and tracks toward the Atlas foothills, with a gradual introduction to the route surfaces."],
      ["Foothills to Ouirgane", "Asni · Ouirgane", 72, 1100, "Ride rural lanes and gravel sections through mountain scenery. The guide manages the climb profile and regrouping points."],
      ["Ouirgane to southern valleys", "Ouirgane · Ijoukak area", 78, 950, "Continue south through valley communities and mountain roads, stopping for water and local lunch along the route."],
      ["Ijoukak toward Taroudant hinterland", "Ijoukak · Tizi n’Test region · Taroudant hinterland", 82, 1250, "Cross a high Atlas route toward the Souss side. The final road choice and transfer support depend on weather and road conditions."],
      ["Taroudant ride and departure", "Taroudant · Souss plain", 32, 300, "Take a short local ride or enjoy time in Taroudant before the agreed departure transfer. Confirm onward transport in your proposal."],
    ],
  ),
  atlasDesertGravel8Day: tour(
    "8-Day Gravel Cycling Tour: Atlas to Desert", "8 days", "High Atlas and southern Morocco", "Gravel cycling", "Experienced", "GRAVEL CYCLING", "/images/atlas-to-desert-biking-tour.jpg",
    "Travel by gravel bike from mountain country toward Morocco’s desert landscapes.",
    ["A proposed point-to-point journey from the Atlas toward the south, combining mountain roads, gravel tracks and open desert-edge scenery.", "Weather, water access, surface conditions and support vehicles are central to final route planning."],
    ["Ride a mountain-to-desert route", "Experience varied terrain and landscapes", "Local support planned between remote stages", "Eight days including arrival and departure"],
    [
      ["Arrive in Marrakech", "Marrakech", 0, 0, "Meet the team and prepare bikes, luggage and route equipment. Review the support plan for the remote stages."],
      ["Marrakech to Atlas foothills", "Marrakech · Asni area", 55, 650, "Ride out toward the foothills on quiet roads and selected gravel tracks, with a gradual transition from city to mountain terrain."],
      ["Asni to Ouirgane", "Asni · Ouirgane", 68, 1050, "Climb through the Atlas foothills and descend toward Ouirgane, passing villages and cultivated terraces."],
      ["Ouirgane to Ijoukak", "Ouirgane · Ijoukak", 72, 950, "Follow mountain roads and valley tracks south. Plan water and resupply carefully between settlements."],
      ["Cross toward Ouarzazate", "Ijoukak · Tizi n’Test · Ouarzazate", 86, 1450, "Cross a high mountain route and descend toward the southern side of the range. A support vehicle and route alternatives are planned for this demanding stage."],
      ["Ouarzazate to Skoura", "Ouarzazate · Skoura", 62, 450, "Ride toward the palm groves and oasis settlements on quieter roads and suitable gravel lanes."],
      ["Skoura to desert-edge tracks", "Skoura · Dades region", 76, 700, "Continue east through open valleys and dry landscapes, with surface choices guided by conditions and bike setup."],
      ["Finish and depart", "Southern Morocco · transfer to Marrakech", 28, 250, "Complete a final local ride or transfer to the agreed departure point. Exact end point and onward transport are confirmed before travel."],
    ],
  ),
  moroccoGravel11Day: tour(
    "11-Day Morocco Gravel Cycling Tour", "11 days", "Marrakech, Atlas Mountains and southern Morocco", "Gravel cycling", "Experienced", "GRAVEL CYCLING", "/images/gravel-cycling-morocco.jpg",
    "An extended gravel itinerary linking mountain passes, valleys and southern Morocco.",
    ["Spend eleven days on a supported gravel journey across varied Moroccan terrain, with a mix of riding and transfer stages.", "This outline is a starting point: route surfaces, daily distances, accommodation and support need confirmation for your dates."],
    ["Long-form gravel journey across Morocco", "Mountain passes, oasis routes and rural lanes", "Support and resupply planned for remote sections", "A flexible programme for experienced riders"],
    [
      ["Arrive in Marrakech", "Marrakech", 0, 0, "Meet the team, check bicycles and discuss the route, weather, luggage and support vehicle plan."],
      ["Marrakech to Atlas foothills", "Marrakech · Asni", 55, 650, "Ride from the city toward the mountains on quieter roads and selected gravel tracks."],
      ["Asni to Ouirgane", "Asni · Ouirgane", 68, 1050, "Climb through foothill villages and descend toward Ouirgane, with regular regrouping and water stops."],
      ["Ouirgane to Ijoukak", "Ouirgane · Ijoukak", 72, 950, "Follow rural roads and mountain tracks south through the valley communities."],
      ["Ijoukak to Ouarzazate", "Ijoukak · Tizi n’Test · Ouarzazate", 86, 1450, "Cross the high route toward Ouarzazate. Support and a weather alternative are essential for this exposed stage."],
      ["Ouarzazate to Skoura", "Ouarzazate · Skoura", 62, 450, "Ride east toward the palm groves and oasis landscapes on quiet roads and suitable tracks."],
      ["Skoura to Dades Valley", "Skoura · Dades", 78, 700, "Continue through the southern valleys, balancing riding time with planned resupply and support."],
      ["Dades Valley loop", "Dades · surrounding villages", 52, 850, "Explore a local loop through valley roads and tracks, with time to recover and enjoy the landscape."],
      ["Dades toward the desert edge", "Dades · Tinghir · Tinejdad", 84, 550, "Ride across changing terrain toward the desert edge, with support between towns and planned water stops."],
      ["Desert-edge gravel ride", "Tinejdad · oasis routes", 58, 350, "Complete a shorter local stage on open tracks and oasis roads. The route is adjusted to heat and surface conditions."],
      ["Departure transfer", "Southern Morocco · Marrakech", 0, 0, "Transfer according to your flight and tour plan. Final departure location and transfer service are confirmed in the proposal."],
    ],
  ),
  hikeBike7Day: tour(
    "7-Day Hike & Bike Morocco", "7 days", "High Atlas Mountains and Marrakech", "Mountain biking and hiking", "Flexible, adapted to the activity", "MTB ADVENTURE", "/images/group-cycling-atlas-mountains.jpg",
    "Combine guided mountain biking with walks through Atlas villages and valleys.",
    ["A mixed-activity week combining selected bike stages, scenic walks and time in mountain communities.", "The ratio of riding to walking, daily distances and transfers are tailored to your group and confirmed before departure."],
    ["Combine mountain biking and hiking", "Explore Atlas villages at two different paces", "Private programme for mixed interests", "Time for Marrakech and the mountains"],
    [
      ["Arrive in Marrakech", "Marrakech", 0, 0, "Meet the local team and review the walking and cycling plan, equipment needs and transfers."],
      ["Marrakech to Imlil by bike", "Marrakech · Asni · Imlil", 28, 600, "Transfer toward Imlil and ride a gentle introductory stage on valley roads and village tracks."],
      ["Walk the Imlil valley paths", "Imlil · Aroumd · nearby villages", 0, 500, "Take a guided walk between mountain settlements and cultivated terraces, with time for local stops and views."],
      ["Bike the Azzaden foothills", "Imlil · Azzaden Valley", 34, 800, "Ride selected tracks and village routes through the Azzaden area, adapting the technical level to the group."],
      ["Walk in the Ouirgane area", "Ouirgane · valley paths", 0, 350, "Explore the foothills on foot, following village paths and countryside trails at a comfortable pace."],
      ["Combined ride and local visit", "Ouirgane · Amizmiz area", 26, 500, "Choose a shorter bike ride or walking option, with time to visit the local area and enjoy a relaxed lunch."],
      ["Return to Marrakech", "Atlas foothills · Marrakech", 18, 250, "Complete an optional morning ride or walk before returning to Marrakech. Activity and transfer timing depend on onward travel."],
    ],
  ),
  toubkalAgafayHikeBike8Day: tour(
    "Hike & Bike: Toubkal & Agafay", "8 days", "Marrakech, Imlil, Mount Toubkal and Agafay Desert", "Trekking and mountain biking", "Moderate to hard; summit day is demanding", "MTB ADVENTURE", "/images/toubkal-imlil-enduro-mtb-expedition.jpg",
    "Climb Toubkal and Ride the Agafay Desert.",
    ["Combine a guided ascent of Mount Toubkal with two mountain-bike stages through Atlas valleys and the rocky Agafay Desert. The journey links Marrakech, Imlil, the Toubkal refuge, the Imnan Valley, Ouirgane and Lake Lalla Takerkoust.", "The trek reaches 4,167 m at the summit. Walking time, altitude gain, descent, overnight camps and the cycling stages make this a demanding mixed-activity trip; allow time to acclimatise and discuss your fitness and experience with the team before booking.", "Indicative cycling distance is 95 km across Days 5 and 6. Trekking-day walking distances have not been provided, so the profile reports the supplied elevation figures and the final walking routes should be confirmed with the guide."],
    ["Trek over Tizi Mzik and camp in the Tamsoult Valley", "Climb to the Toubkal Refuge via the Aguelzim Pass", "Summit Mount Toubkal at 4,167 m", "Ride 50 km through the Imnan Valley to Ouirgane", "Cycle from Ouirgane to the Agafay Desert via Lake Lalla Takerkoust", "Finish with a guided Marrakech city visit"],
    [
      ["Arrival in Marrakech", "Marrakech Menara Airport · Marrakech", 0, 0, "Meet at Marrakech Menara Airport and transfer to the hotel, about 15 minutes away. Later, meet the guide for a trip briefing. If time allows, explore the old town, Bahia Palace and Jemaa el-Fna.", "Transfer and city time", ["Drive: about 15 minutes from the airport.", "Accommodation: hotel.", "Level: easy."]],
      ["Marrakech to the Tamsoult Valley", "Marrakech · Imlil · Tizi Mzik Pass · Tamsoult Valley", 0, 790, "After breakfast, drive about two hours to Imlil. Meet the muleteers and begin a five-hour walk over Tizi Mzik Pass (2,489 m), then descend to camp in the Tamsoult Valley.", "Trekking · about 5 hours", ["Walking: about 5 hours.", "Elevation: +790 m / −300 m.", "Drive: about 2 hours to Imlil.", "Accommodation: camp.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Tamsoult to the Toubkal Refuge", "Tamsoult Valley · Aguelzim Pass · Toubkal Refuge", 0, 1100, "Follow an old mule path on a steady climb to the Aguelzim Pass (3,550 m), with a wide view of the Toubkal massif. After a picnic lunch, descend to the refuge at 3,207 m and camp for the night.", "Trekking · about 6.5 hours", ["Walking: about 6.5 hours.", "Elevation: +1,100 m / −300 m.", "Accommodation: wild camp near the refuge.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Toubkal Summit and Aremd", "Toubkal Refuge · Mount Toubkal (4,167 m) · Aremd", 0, 960, "Start early for the summit climb, reaching the top of Mount Toubkal (4,167 m) in about three and a half hours. After time at the summit, descend to the refuge for lunch and continue to Aremd for the night.", "Summit trek · about 9 hours", ["Walking: about 9 hours.", "Elevation: +960 m / −2,267 m.", "Accommodation: guesthouse, Dar Aremd or similar.", "Meals: breakfast, lunch and dinner.", "Level: moderate to hard; a demanding summit day."]],
      ["Aremd to Ouirgane via the Imnan Valley", "Aremd · Imlil · Tizi n’Tamatert · Imnan Valley · Asni · Ouirgane", 50, 800, "Bring out the bikes and roll down to Imlil. Climb to Tizi n’Tamatert (2,380 m) through the Berber villages of Ikiss and Tinghrin, then stop for lunch among the terraced fields of the Imnan Valley. Enjoy a long descent to Asni before a short transfer to the Ouirgane guesthouse. An optional 18 km ride to the guesthouse can be discussed.", "Mountain biking · 50 km", ["Cycling: about 50 km.", "Elevation: +800 m / −1,400 m.", "Optional extension: about 18 km to the guesthouse.", "Accommodation: guesthouse or auberge.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Ouirgane and the Agafay Desert", "Ouirgane · Tizi Ouadou · Lake Lalla Takerkoust · Agafay Desert", 45, 750, "Warm up with a short climb to Tizi Ouadou (1,276 m), pause for the view and mint tea, then descend through the valley to Lake Lalla Takerkoust for lunch by the water. Ride the final section into Agafay and stay at a comfortable desert camp.", "Mountain biking · 45 km", ["Cycling: about 45 km.", "Elevation: +750 m / −680 m.", "Accommodation: luxury desert camp.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Agafay to Marrakech", "Agafay Desert · Marrakech Medina", 0, 0, "After breakfast, transfer to Marrakech for a guided city visit. See Bahia Palace and the Koutoubia Mosque, then walk through the old medina to Jemaa el-Fna.", "Transfer and city walk", ["Accommodation: hotel.", "Meals: breakfast.", "Level: easy."]],
      ["Departure from Marrakech", "Marrakech · Menara Airport", 0, 0, "Transfer to Menara Airport for your flight. Hotel check-out is at 11:30; the team will coordinate the departure transfer with your flight time.", "Airport transfer", ["Drive: about 15 minutes to the airport.", "Meals: breakfast."]],
    ],
  ),
  caravanRoadGravel8Day: tour(
    "Caravan Road Gravel Bike Tour", "8 days", "Marrakech, Skoura Oasis, Dades Gorges, Jebel Saghro and the Draa Valley", "Gravel cycling", "Moderate", "GRAVEL CYCLING", "/images/gravel-desert-cycling-morocco.JPG",
    "Follow Morocco’s old caravan routes by gravel bike, from the High Atlas to the Draa Valley.",
    ["Ride a supported eight-day gravel journey from Marrakech into Morocco’s southern oasis country. The route crosses the High Atlas, begins riding near Ghassat, follows the Skoura palm grove and Dades Gorges, then reaches the remote Jebel Saghro and Draa Valley before returning via Ait Ben Haddou.", "The programme combines five cycling stages with scenic drives and a short guided walk. Stage distances and elevation are indicative; Day 3 climbing is an estimate and should be confirmed against the final route file. Accommodation, meals, transfers and support are confirmed in the written proposal."],
    ["Start cycling near Ghassat after crossing the High Atlas", "Ride red-earth tracks beside the river to Skoura Oasis", "Explore the Dades Gorges and remote Jebel Saghro", "Follow an old caravan route down to the Draa Valley", "Visit the Ait Ben Haddou kasbah on the return to Marrakech"],
    [
      ["Welcome to Marrakech", "Marrakech Menara Airport · Marrakech", 0, 0, "Meet at Marrakech Menara Airport and transfer to the hotel. Later, meet the guide for a short briefing. If time allows, explore the old town, Bahia Palace and Jemaa el-Fna.", "Arrival and transfer", ["Drive: about 20 minutes from the airport.", "Accommodation: hotel.", "Level: easy."]],
      ["Marrakech to Skoura Oasis", "Marrakech · High Atlas crossing · Ghassat · Skoura", 35, 480, "Drive south across the High Atlas to Ghassat, where the ride begins. Follow red-earth tracks beside the river toward Skoura Oasis. This introductory stage offers time to settle into the bike and terrain before the longer days. Spend the night in a kasbah hotel.", "Gravel cycling · 35 km", ["Cycling: about 35 km.", "Elevation: +480 m / −490 m.", "Drive: about 5 hours to the start near Ghassat.", "Accommodation: kasbah hotel.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Skoura Oasis to the Dades Gorges", "Skoura Oasis · Kelaat M’Gouna · Dades Valley · Dades Gorges", 68, 600, "Leave the Skoura palm grove and follow rural roads and gravel tracks east through oasis villages and the Valley of Roses toward the Dades Gorges. Pause for water and a supported lunch, then continue to the overnight stop in the gorge area. The 600 m climbing figure is an estimate because the supplied itinerary gives distance but no elevation; confirm it against the final route file.", "Gravel cycling · 68 km", ["Cycling: about 68 km.", "Estimated elevation: about +600 m; confirm against the final route.", "Accommodation: guesthouse or hotel as confirmed.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Dades Gorges and Jebel Saghro", "Dades Gorges · Boumalne Dades · Jebel Saghro", 68, 1200, "Ride from the guesthouse toward remote Berber villages in Jebel Saghro. A short climb to Boumalne Dades leads to about 15 km of flatter riding. Stop for tea with a local family, then cross the rocky Saghro massif to the guesthouse.", "Gravel cycling · 68 km", ["Cycling: about 68 km.", "Elevation: +1,200 m / −1,000 m.", "Accommodation: guesthouse.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Jebel Saghro to the Draa Valley", "Jebel Saghro plateau · caravan route · Draa Valley", 64, 850, "Begin with a 5 km climb to the high Saghro plateau and views back toward the High Atlas. Continue over rolling terrain before descending the old caravan route into the Draa Valley. Stay overnight in a kasbah hotel.", "Gravel cycling · 64 km", ["Cycling: about 64 km.", "Elevation: +850 m / −650 m.", "Drive: about 30 minutes as required by the route plan.", "Accommodation: kasbah hotel.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Draa Valley and Tizgui Waterfall", "Draa Valley · palm groves · Tizgui Waterfall · Ouarzazate", 46, 400, "Ride an easier, mostly flat or downhill stage through the oasis and past old mud-brick villages. Stop for a picnic in the palm groves and continue to the Tizgui Waterfall, then transfer to Ouarzazate for the night.", "Gravel cycling · 46 km", ["Cycling: about 46 km.", "Elevation: +400 m / −290 m.", "Drive: about 1 hour to Ouarzazate.", "Accommodation: hotel.", "Meals: breakfast, lunch and dinner.", "Level: moderate."]],
      ["Ouarzazate to Marrakech via Ait Ben Haddou", "Ouarzazate · Ait Ben Haddou · Marrakech", 0, 0, "Follow the caravan road through a green oasis to Ait Ben Haddou, known for its historic ksar and film locations. After lunch, take a walk through the old village before driving back to Marrakech.", "Drive and short walk", ["Walking: about 1 hour at Ait Ben Haddou.", "Drive: about 5 hours to Marrakech.", "Accommodation: hotel.", "Meals: breakfast and lunch.", "Level: easy."]],
      ["Departure from Marrakech", "Marrakech · Menara Airport", 0, 0, "Transfer to Menara Airport for your flight. Hotel check-out is at 11:30; confirm the transfer timing with the team when you share your flight details.", "Airport transfer", ["Drive: about 20 minutes to the airport.", "Meals: breakfast."]],
    ],
  ),
  atlasDescentEnduro3Day: tour(
    "Enduro: 3-Day Atlas Descent", "3 days", "Imlil and High Atlas Mountains", "Enduro mountain bike", "Advanced", "MTB ADVENTURE", "/images/enduro-morrocco-cycling-tour.jpg",
    "Three guided days of natural Atlas singletrack and technical descents.",
    ["Ride a compact enduro programme based around the trails and mountain terrain near Imlil.", "Stage selection, uplift or transfers, protective equipment and trail access are confirmed with the guide before riding."],
    ["Three days of enduro-focused riding", "Natural singletrack and technical descents", "Local guide chooses lines for conditions", "Private pace and route discussion"],
    [
      ["Arrival and Imlil trail warm-up", "Marrakech · Imlil · Tamatert", 22, 650, "Transfer to Imlil, check the bikes and ride a warm-up loop on nearby trails to assess group pace and conditions."],
      ["High Atlas enduro stage", "Imlil · Tachedirt · valley trails", 34, 1100, "Ride a longer mountain stage with climbs, natural descents and technical sections selected by the guide. Take breaks between trail zones."],
      ["Final descent and return", "Imlil · Atlas foothills · Marrakech", 28, 750, "Complete a final enduro ride on suitable trails before returning to Marrakech. Exact distance depends on trail access and transfers."],
    ],
  ),
  atlasVillagesEbike5Day: tour(
    "5-Day Atlas Villages by E-Bike", "5 days", "Atlas Mountains near Marrakech", "E-MTB / electric mountain bike", "Flexible, route dependent", "E-MTB EXPERIENCE", "/images/atlas-mountains-ebike-tour.jpg",
    "Explore Atlas villages and valley tracks on a five-day electric bike journey.",
    ["Ride between mountain settlements, cultivated terraces and valley viewpoints with the extra range of electric assistance.", "The route plan includes practical battery management, charging possibilities and daily climbing suited to the group."],
    ["Ride through traditional Atlas villages", "Electric assistance for mountain climbs", "Five days of varied valley routes", "Private departure and flexible stage planning"],
    [
      ["Marrakech arrival and e-bike briefing", "Marrakech", 0, 0, "Meet the guide, check e-bike fit and battery operation, and review charging and luggage arrangements."],
      ["Marrakech to Imlil villages", "Marrakech · Asni · Imlil", 30, 650, "Transfer to the Atlas foothills and ride through village lanes and cultivated terraces toward Imlil."],
      ["Tamatert and high villages", "Imlil · Tamatert · Tachedirt", 38, 1000, "Climb to high settlements and descend through the valley. Plan assistance levels and charging around the route."],
      ["Azzaden village circuit", "Imlil · Azzaden Valley", 36, 850, "Explore village paths and valley tracks, stopping to enjoy the landscape and local communities along the way."],
      ["Ouirgane and return to Marrakech", "Azzaden · Ouirgane · Marrakech", 32, 600, "Ride a final foothill route before returning to Marrakech. Adjust the stage to suit battery range, weather and onward plans."],
    ],
  ),
} satisfies Record<string, TourDetail>;
