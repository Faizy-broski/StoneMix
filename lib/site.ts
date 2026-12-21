export const SITE_URL = "https://stonemix.uk"

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Areas", href: "/areas" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const

/*
 * Images and videos are served from the GitHub repo through the jsDelivr CDN
 * rather than from this app's /public. On Vercel the URLs are pinned to the
 * deployed commit, so they always match the code and jsDelivr caches them
 * permanently; elsewhere they follow `main`. `next dev` uses the local /public,
 * so new, not-yet-pushed files show up while developing. Set
 * NEXT_PUBLIC_ASSET_BASE to override the base.
 */
const ASSET_BASE =
  process.env.NEXT_PUBLIC_ASSET_BASE ??
  (process.env.NODE_ENV === "development"
    ? ""
    : `https://cdn.jsdelivr.net/gh/Faizy-broski/StoneMix@${
        process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || "main"
      }/public`)

export const asset = (path: `/${string}`) => `${ASSET_BASE}${path}`

export const ASSETS = {
  logo: asset("/images/logo.svg"),
  hero: asset("/images/hero-bg.svg"),
  heroVideo: asset("/vid/hero-bg.mp4"),
  material: asset("/images/material.svg"),
  materialVideo: asset("/vid/material.mp4"),
  materialBackdrop: asset("/images/material-bg.svg"),
  servicesBackdrop: asset("/images/services-bg.svg"),
  truck: asset("/images/truck.svg"),
  statsVideo: asset("/vid/stats.mp4"),
  chooseVideo: asset("/vid/choose.mp4"),
  // Stonemix volumetric truck: a pour on site (1774 × 887) and a side-on cutout (1600 × 609, transparent).
  pourPhoto: asset("/images/photos/volumetric-pour.jpg"),
  truckSide: asset("/images/photos/truck-side.png"),
  // Branded volumetric truck on a driveway (1448 × 1086) and beside a boom pump (1620 × 971).
  truckDriveway: asset("/images/photos/stonemix-truck-driveway.jpg"),
  pumpSite: asset("/images/photos/stonemix-pump-site.jpg"),
  // The fleet at the yard (1448 × 1086); number plates blurred.
  yard: asset("/images/photos/stonemix-yard.jpg"),
  // Served from this app's /public until they are pushed for the CDN.
  faqBackdrop: "/images/faq.svg",
  footerBackdrop: "/images/footer-bg.svg",
} as const

// `body` is split where the desktop design breaks the line.
export const REASONS = [
  {
    title: "Quality You Can Rely On",
    body: [
      "We use quality materials and suitable concrete",
      "mixes for residential, commercial and construction projects.",
    ],
  },
  {
    title: "Concrete When You Need It",
    body: [
      "We offer flexible quantities, mix-on-site supply",
      "and pumping options to meet different site requirements.",
    ],
  },
] as const

export const OUTCOMES = [
  { name: "Coastal House", tags: "Ready mix / Pumping", image: asset("/images/outcome1.svg"), width: 1268, height: 828 },
  { name: "Civic Structure", tags: "Supply / Delivery", image: asset("/images/outcome2.svg"), width: 807, height: 810 },
] as const

export const STATS = [
  { value: "15+", label: "Years" },
  { value: "500+", label: "Projects" },
  { value: "30+", label: "Active sites" },
  { value: "04", label: "Locations" },
] as const

export type Faq = { question: string; answer: string }

export type Service = {
  slug: string
  title: string
  short: string
  tags: readonly string[]
  image: string
  intro: string
  benefits: readonly { title: string; body: string }[]
  process: readonly string[]
  faqs: readonly Faq[]
}

export const SERVICES: readonly Service[] = [
  {
    slug: "volumetric-concrete",
    title: "Volumetric Concrete",
    short: "Concrete mixed fresh on site by volume, so you pour exactly what you need.",
    tags: ["Mixed on site", "Exact volume", "No waste"],
    image: asset("/images/photos/stonemix-truck-driveway.jpg"),
    intro:
      "Our volumetric trucks carry cement, sand, stone and water in separate compartments and only mix them when we arrive. You get fresh concrete at the strength you ordered, mixed in front of you, and you pay for the cubic metres you actually use.",
    benefits: [
      { title: "Pay for what you use", body: "We measure what is poured, not what was loaded. No part-load surcharges and no paying for a full drum you don't need." },
      { title: "Always fresh", body: "Nothing is mixed until it is needed, so there is no time limit ticking on the journey and no concrete going off in traffic." },
      { title: "Change on the day", body: "Need a little more, or a different mix for the next section? We can adjust the quantity and the mix on site." },
      { title: "Several mixes, one visit", body: "Footings, a slab and a path can each get the right mix from the same truck in the same visit." },
    ],
    process: [
      "Tell us the job, the rough volume and the postcode.",
      "We confirm the mix, the time slot and access for the truck.",
      "We arrive, calibrate and mix fresh as you pour.",
      "You pay for the cubic metres actually used.",
    ],
    faqs: [
      { question: "What is volumetric concrete?", answer: "It is concrete mixed on site from dry materials carried in separate compartments on the truck. The mix is made as it is poured, instead of being batched at a plant and carried in a rotating drum." },
      { question: "Is volumetric concrete as strong as ready mix?", answer: "Yes. The truck is calibrated to produce the specified mix, and fresh concrete placed straight away performs to the same standards." },
      { question: "What if I run short or over-order?", answer: "Because we mix on demand, you can top up on the spot, and anything not mixed stays as dry material on the truck. You only pay for what is mixed." },
      { question: "Can you do small loads?", answer: "Yes. Small pours are where volumetric works best, because there is no minimum drum to fill." },
    ],
  },
  {
    slug: "concrete-pumping",
    title: "Concrete Pumping",
    short: "Place concrete where the truck can't reach: back gardens, basements and upper floors.",
    tags: ["Reach", "Flow", "Accuracy"],
    image: asset("/images/photos/stonemix-pump-site.jpg"),
    intro:
      "When the pour is behind the house, down a narrow side passage or up on a raised slab, our pumping service puts the concrete exactly where it is needed. It saves barrowing time, keeps the site cleaner and gets the job finished while the concrete is fresh.",
    benefits: [
      { title: "Reach difficult spots", body: "Pump lines run through gardens, over walls and into basements where a truck chute can't get." },
      { title: "Faster pours", body: "A pump places concrete far quicker than barrows, which matters on large slabs and foundations." },
      { title: "Less mess", body: "No wheelbarrow runs across lawns, drives and finished floors." },
      { title: "Paired with volumetric", body: "Pump and mixer arrive together, so the concrete is fresh at the end of the line." },
    ],
    process: [
      "Send us the postcode and photos of the access if you can.",
      "We advise on the pump and line length needed.",
      "Pump and volumetric truck arrive together on the day.",
      "We place the concrete and clean down the lines.",
    ],
    faqs: [
      { question: "When do I need a concrete pump?", answer: "If the truck can't get within chute reach of the pour, such as a back garden, a basement or an upper floor, a pump is usually quicker and cheaper than barrowing." },
      { question: "Can you pump through a house?", answer: "Lines can often be run through a side passage, a garage or over a fence. Send us photos and we will advise on the best route." },
      { question: "Does pumping change the mix?", answer: "A pumpable mix is designed to flow through the line. We set this up on the volumetric truck so it arrives at the pump fresh." },
    ],
  },
  {
    slug: "screed",
    title: "Screed (Dry & Liquid)",
    short: "Traditional dry screed and free-flowing liquid screed for level floors.",
    tags: ["Level", "Smooth", "UFH-ready"],
    image: asset("/images/s4.svg"),
    intro:
      "We supply traditional sand and cement dry screed and free-flowing liquid screed. Liquid screed suits underfloor heating and large open-plan areas, and dry screed suits smaller rooms and areas that need to be walked on sooner.",
    benefits: [
      { title: "Underfloor heating", body: "Liquid screed flows around heating pipes with no air pockets, for better heat transfer." },
      { title: "Large areas, fast", body: "Liquid screed can cover big floor areas in a single day." },
      { title: "Traditional option", body: "Dry screed is available for smaller jobs, patch repairs and areas that need early foot traffic." },
      { title: "Mixed to order", body: "Quantities are made to suit the floor area, with nothing wasted." },
    ],
    process: [
      "Tell us the floor area, the depth and whether there is underfloor heating.",
      "We recommend dry or liquid screed and confirm the quantity.",
      "We deliver and place the screed on the day.",
      "We advise on drying times before floor finishes go down.",
    ],
    faqs: [
      { question: "Dry or liquid screed: which do I need?", answer: "Liquid screed is usually best for underfloor heating and larger areas. Dry screed suits smaller rooms, repairs and areas that need to take foot traffic sooner." },
      { question: "How long does screed take to dry?", answer: "It depends on the type, the depth and the conditions. We will give you guidance for your floor before the pour." },
    ],
  },
  {
    slug: "commercial-concrete",
    title: "Commercial Concrete",
    short: "Reliable supply for builders, developers and groundworkers.",
    tags: ["Scheduled", "Consistent", "On spec"],
    image: asset("/images/s1.svg"),
    intro:
      "We supply builders, developers and groundwork contractors with concrete mixed to specification on site. Volumetric supply lets you pour in phases, change the mix between elements and avoid paying for returned concrete.",
    benefits: [
      { title: "Mixed to specification", body: "Tell us the strength and spec, and we mix to it on site." },
      { title: "Phased pours", body: "Pour foundations, slabs and kerbs in the order the job needs, without waiting for a new load from the plant." },
      { title: "No returned concrete", body: "You only pay for what is mixed, so there is no charge for leftover concrete." },
      { title: "Pumping on request", body: "Pump and mixer can be booked together for awkward or high-volume pours." },
    ],
    process: [
      "Send drawings, the specification or the volumes you need.",
      "We agree the mixes, the schedule and site access.",
      "We arrive on time and mix to spec as you pour.",
      "We invoice for the volume actually used.",
    ],
    faqs: [
      { question: "Can you supply regular site work?", answer: "Yes. Tell us your programme and we will plan supply around each stage of the build." },
      { question: "Can you match a specified mix?", answer: "Send us the specification and we will confirm the mix before the pour." },
    ],
  },
  {
    slug: "domestic-concrete",
    title: "Domestic Concrete",
    short: "Concrete for homeowners: bases, patios, driveways, footings and extensions.",
    tags: ["Small loads", "Friendly advice", "Tidy"],
    image: asset("/images/outcome1.svg"),
    intro:
      "From a shed base to an extension's foundations, we help homeowners and small builders get the right concrete without the waste. We will talk you through how much you need, which mix suits the job and how to get it to the pour.",
    benefits: [
      { title: "Small jobs welcome", body: "Patios, shed bases, fence posts and paths. No job is too small for a volumetric truck." },
      { title: "Help with quantities", body: "Not sure how much you need? Give us the measurements and we will work it out with you." },
      { title: "Right mix for the job", body: "Footings, driveways and bases each need a different mix, and we can make them all in one visit." },
      { title: "Clean and careful", body: "We respect your property and leave the site tidy." },
    ],
    process: [
      "Tell us what you are building and the measurements.",
      "We suggest the mix and the quantity, and confirm a time.",
      "We mix fresh on your drive and pour where you need it.",
      "You pay only for what is used.",
    ],
    faqs: [
      { question: "How much concrete do I need?", answer: "Multiply length × width × depth in metres to get cubic metres. Send us the measurements and we will check the figure for you." },
      { question: "Can the truck fit on my drive?", answer: "Our trucks need firm ground and reasonable access. If space is tight, a pump can reach the pour from the road." },
    ],
  },
]

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug)

// Booking form choices: every service plus a catch-all.
export const BOOKING_SERVICES: readonly string[] = [...SERVICES.map((s) => s.title), "Others"]

/*
 * Material lab callouts, in design px (1440 frame). `label` is the top-left of
 * the "/ 0N" tag, `line` is [start x, elbow x, y] of the rule, and the rule
 * then runs from the elbow to `dot` on the truck. The dots sit on the parts
 * of the truck photo placed by `truck-figure.tsx` (frame x = 440 + 0.3543 ×
 * photo x, y = 604 + 0.3543 × photo y, in the 2032 × 774 original's pixels).
 */
export const TRUCK_PARTS = [
  { name: "Mixing auger", label: [195.3, 397.7], line: [192.3, 395.5, 477.1], dot: [465, 767] },
  { name: "Aggregate bins", label: [195.3, 576.1], line: [192.3, 396.6, 655.6], dot: [631, 682] },
  { name: "Cement bin", label: [1044.8, 397.7], line: [1193.6, 1015.3, 477.1], dot: [842, 678] },
  { name: "Water tank", label: [1181.4, 561.8], line: [1296.1, 1128.8, 639], dot: [925, 693] },
] as const

export const TRUST_POINTS = [
  { icon: "flask", title: "Mixed fresh on site", body: "Concrete is made at your pour, not hours earlier at a plant." },
  { icon: "scale", title: "Pay for what you use", body: "We charge for the volume poured, never a full load." },
  { icon: "boxes", title: "Any quantity", body: "From a shed base to a full site pour." },
  { icon: "pump", title: "Pumping available", body: "We reach back gardens, basements and upper floors." },
  { icon: "award", title: "Est. 2011", body: "15+ years supplying concrete across Surrey and London." },
  { icon: "receipt", title: "Free quotes", body: "Clear, no-obligation prices before you book." },
] as const

export const HOW_IT_WORKS = [
  { title: "Request a quote", body: "Call, WhatsApp or send the form with your postcode, the job and the rough volume." },
  { title: "We confirm the details", body: "We agree the mix, the time slot and access for the truck, and send a clear price." },
  { title: "We mix and pour on site", body: "We arrive on time, mix fresh as you pour, and you pay for what you use." },
] as const

export const MATERIALS = [
  { name: "Stone", label: "Aggregate", share: "55%" },
  { name: "Cement", label: "Cement", share: "15%" },
  { name: "Water", label: "Water", share: "30%" },
] as const

/*
 * Customer reviews. Only add reviews real customers actually gave (Google,
 * Facebook, email): publishing invented reviews is illegal in the UK (DMCC Act
 * 2024). Entries marked `placeholder` show in development only, and the
 * reviews section hides itself in production when no real ones remain.
 */
export type Review = {
  name: string
  body: string
  /** Star rating the customer gave, 1–5. */
  rating: number
  /** As shown on Google, e.g. "5 months ago". */
  when?: string
  /** "google" shows the Google mark on the card. */
  source?: "google"
  location?: string
  placeholder?: boolean
}

/*
 * UNVERIFIED: these six were supplied without a source and are not yet
 * confirmed as real Google reviews, so they stay `placeholder` (development
 * only). Remove `placeholder: true` from an entry ONLY once it is confirmed,
 * word for word, on Stonemix's Google Business Profile.
 */
const UNVERIFIED = { rating: 5, source: "google" as const, placeholder: true }

export const REVIEWS: readonly Review[] = [
  {
    ...UNVERIFIED,
    name: "James Mitchell",
    when: "5 months ago",
    body: "Really impressed with Stonemix. We ordered concrete for our new driveway and everything went smoothly. The team arrived on time, mixed the exact amount we needed on site and were very helpful throughout. Great service from start to finish.",
  },
  {
    ...UNVERIFIED,
    name: "Sarah Thompson",
    when: "6 months ago",
    body: "Used Stonemix for a garden extension where access was quite difficult. Their concrete pumping service made everything so much easier. The team was professional, friendly and kept us informed throughout. Would definitely recommend.",
  },
  {
    ...UNVERIFIED,
    name: "Daniel Foster",
    when: "1 year ago",
    body: "Excellent experience with Stonemix for our house extension foundations. Being able to mix concrete fresh on site and adjust the quantity was a real advantage. No unnecessary waste and no complications. Very reliable service.",
  },
  {
    ...UNVERIFIED,
    name: "Michael Bennett",
    when: "8 months ago",
    body: "We've used Stonemix for a commercial building project and have been pleased with the service. Good communication, flexible quantities and a professional team. Having concrete mixed to specification on site makes a real difference.",
  },
  {
    ...UNVERIFIED,
    name: "Emma Richardson",
    when: "4 months ago",
    body: "Stonemix supplied liquid screed for our underfloor heating project. Everything was well organised and the team clearly knew what they were doing. The whole process was straightforward, and we're very happy with the result.",
  },
  {
    ...UNVERIFIED,
    name: "Oliver Harris",
    when: "11 months ago",
    body: "Needed concrete for a new patio and shed base. Stonemix provided a competitive quote and delivered exactly what we needed. The on-site mixing is a brilliant idea, especially when you don't want to waste leftover concrete. Highly recommended.",
  },
]

/*
 * The Google Business Profile summary shown beside the reviews. Copy the
 * rating and count from the live profile; the summary stays hidden until both
 * are filled in, and must be kept in step with Google.
 */
export const GOOGLE_PROFILE = {
  /** Average rating on Google, e.g. 4.9. 0 = hidden. */
  rating: 0,
  /** Total number of Google reviews. 0 = hidden. */
  count: 0,
  /** Link to the reviews on Google (Maps or Search). */
  url: "",
}

export const FAQS: readonly Faq[] = [
  {
    question: "What concrete services do you provide?",
    answer:
      "We supply ready mix concrete, mix-on-site concrete, liquid and dry screed, and concrete pump services for residential and commercial projects.",
  },
  {
    question: "Do you mix concrete on site?",
    answer:
      "Yes. Our volumetric trucks mix concrete fresh on site, so you get exactly the quantity you need and only pay for what you use.",
  },
  {
    question: "Do you supply both dry and liquid screed?",
    answer:
      "Yes. We supply traditional dry screed and free-flowing liquid screed, suitable for underfloor heating and large floor areas.",
  },
  {
    question: "Do you provide concrete pump hire?",
    answer:
      "Yes. Our concrete pumping service places concrete accurately where trucks can't reach, from back gardens to upper floors.",
  },
  {
    question: "Can you supply concrete for small projects?",
    answer:
      "Absolutely. We offer flexible quantities, so we can deliver for anything from a single footing or patio base to a full site pour.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We are based near Shepperton and cover Surrey, Middlesex and south-west London, including Staines, Chertsey, Weybridge, Walton-on-Thames, Kingston, Richmond and Wimbledon.",
  },
]

export type Area = { slug: string; name: string; postcodes: string; tier: 1 | 2 | 3; blurb: string }

export const AREA_TIERS = {
  1: "Core area · 0–5 miles",
  2: "Nearby · 5–10 miles",
  3: "Wider area · 10–15 miles",
} as const

export const AREAS: readonly Area[] = [
  // Priority 1 (0–5 miles)
  { slug: "shepperton", name: "Shepperton", postcodes: "TW17", tier: 1, blurb: "Shepperton is home turf for Stonemix. From riverside gardens along the Thames to new builds across the village, we reach most Shepperton jobs within minutes of leaving the yard." },
  { slug: "ashford", name: "Ashford", postcodes: "TW15", tier: 1, blurb: "Ashford's mix of family homes and busy commercial units close to Heathrow keeps our trucks regular visitors. We supply patio bases, extensions and commercial slabs across TW15." },
  { slug: "sunbury-on-thames", name: "Sunbury-on-Thames", postcodes: "TW16", tier: 1, blurb: "With quick access from the M3, Sunbury-on-Thames is one of our most frequent stops. We handle everything from driveway bases in Sunbury Common to footings near the river." },
  { slug: "chertsey", name: "Chertsey", postcodes: "KT16", tier: 1, blurb: "Close to junction 11 of the M25, Chertsey gets fast service from our trucks. We supply builders and homeowners across KT16, from town-centre properties to rural plots." },
  { slug: "laleham", name: "Laleham", postcodes: "TW18", tier: 1, blurb: "Laleham's riverside village between Staines and Shepperton is right on our doorstep. Volumetric trucks are well suited to its narrow lanes and smaller garden pours." },
  { slug: "staines-upon-thames", name: "Staines-upon-Thames", postcodes: "TW18", tier: 1, blurb: "Staines-upon-Thames is a short run from our base. We supply house builders, landscapers and groundworkers across TW18, with pumping for gardens the truck can't reach." },
  { slug: "walton-on-thames", name: "Walton-on-Thames", postcodes: "KT12", tier: 1, blurb: "Walton-on-Thames has many extensions and garden projects behind tight side access. Our pumping service and on-site mixing make those pours straightforward." },
  { slug: "weybridge", name: "Weybridge", postcodes: "KT13", tier: 1, blurb: "From St George's Hill to the roads around Brooklands, Weybridge projects often need care and precision. We mix to specification on site and pour exactly what the job needs." },
  // Priority 2 (5–10 miles)
  { slug: "addlestone", name: "Addlestone", postcodes: "KT15", tier: 2, blurb: "Addlestone's steady flow of new homes and refurbishments keeps us busy in KT15. We supply foundations, slabs and driveways with concrete mixed fresh on arrival." },
  { slug: "egham", name: "Egham", postcodes: "TW20", tier: 2, blurb: "Egham, near Runnymede and the M25, is an easy run for our trucks. We serve homeowners and contractors across TW20 with small and large pours alike." },
  { slug: "virginia-water", name: "Virginia Water", postcodes: "GU25", tier: 2, blurb: "Larger properties around Virginia Water and Wentworth often mean long driveways and bigger pours. We supply volumetric concrete and pumping to match." },
  { slug: "west-byfleet", name: "West Byfleet", postcodes: "KT14", tier: 2, blurb: "West Byfleet homeowners and builders use us for extensions, garden rooms and driveways. We bring the materials and mix the exact volume on site." },
  { slug: "byfleet", name: "Byfleet", postcodes: "KT14", tier: 2, blurb: "Byfleet, beside the Wey Navigation, has plenty of garden and outbuilding projects. Our trucks handle small loads without minimum-order waste." },
  { slug: "esher", name: "Esher", postcodes: "KT10", tier: 2, blurb: "Esher's period homes and new builds often call for carefully planned pours. We advise on mixes and access, and pump where the truck can't reach." },
  { slug: "hersham", name: "Hersham", postcodes: "KT12", tier: 2, blurb: "Hersham sits between Walton and Esher, a short trip for our trucks. We supply bases, footings and slabs for homes and businesses across the village." },
  { slug: "cobham", name: "Cobham", postcodes: "KT11", tier: 2, blurb: "Near junction 10 of the M25 and the A3, Cobham is well within our range. We supply large residential projects and smaller garden jobs alike." },
  { slug: "feltham", name: "Feltham", postcodes: "TW13 / TW14", tier: 2, blurb: "Feltham's mix of homes and industrial units means jobs of every size. We supply domestic pours and commercial slabs across TW13 and TW14." },
  { slug: "hampton", name: "Hampton", postcodes: "TW12", tier: 2, blurb: "Hampton, between Bushy Park and the river, has many garden projects behind narrow access. On-site mixing and pumping get the concrete where it is needed." },
  // Priority 3 (10–15 miles)
  { slug: "richmond", name: "Richmond", postcodes: "TW9 / TW10", tier: 3, blurb: "Richmond projects are often in tight streets with limited parking. Our volumetric trucks pour only what is needed, and pumping reaches back gardens without barrowing through the house." },
  { slug: "teddington", name: "Teddington", postcodes: "TW11", tier: 3, blurb: "Teddington's terraced streets and riverside homes suit on-demand mixing. We supply extensions, garden rooms and basement work across TW11." },
  { slug: "kingston-upon-thames", name: "Kingston upon Thames", postcodes: "KT1 / KT2", tier: 3, blurb: "Kingston upon Thames has a busy building scene, from house extensions to commercial work. We supply concrete mixed to specification across KT1 and KT2." },
  { slug: "twickenham", name: "Twickenham", postcodes: "TW1 / TW2", tier: 3, blurb: "Twickenham homeowners and builders use us for foundations, slabs and garden projects. We plan around parking and access so pours run smoothly." },
  { slug: "barnes", name: "Barnes", postcodes: "SW13", tier: 3, blurb: "Barnes properties often have limited access and high-value finishes. We pump concrete carefully to the pour and keep the site tidy." },
  { slug: "putney", name: "Putney", postcodes: "SW15", tier: 3, blurb: "Putney's basements, extensions and refurbishments need reliable supply in busy streets. We mix on site so there is no waste and no returned concrete." },
  { slug: "wimbledon", name: "Wimbledon", postcodes: "SW19", tier: 3, blurb: "From the Village to South Wimbledon, we supply concrete for extensions, basements and driveways across SW19, with pumping for hard-to-reach pours." },
  { slug: "surbiton", name: "Surbiton", postcodes: "KT5 / KT6", tier: 3, blurb: "Surbiton's family homes keep us busy with extensions, patios and garden rooms. We mix the exact volume on site, so you pay only for what you use." },
]

export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug)

// Placeholder shots until the gallery photos are added to /public/images.
export const GALLERY = [
  { image: asset("/images/photos/volumetric-pour.jpg"), alt: "Stonemix volumetric truck pouring concrete into foundation formwork" },
  { image: asset("/images/photos/stonemix-truck-driveway.jpg"), alt: "Stonemix volumetric concrete truck on a gravel driveway beside a groundworks site" },
  { image: asset("/images/photos/stonemix-pump-site.jpg"), alt: "Stonemix volumetric truck feeding a boom concrete pump on site" },
  { image: asset("/images/photos/stonemix-yard.jpg"), alt: "The Stonemix fleet lined up at the yard" },
  { image: asset("/images/s1.svg"), alt: "Ready mix concrete truck" },
  { image: asset("/images/s2.svg"), alt: "Mix on site truck" },
  { image: asset("/images/s3.svg"), alt: "Concrete pumping" },
  { image: asset("/images/s4.svg"), alt: "Supply and delivery" },
  { image: asset("/images/outcome1.svg"), alt: "Coastal house project" },
  { image: asset("/images/outcome2.svg"), alt: "Civic structure project" },
] as const

export const CONTACT = {
  address: "stonemix.uk",
  email: "Stonemix2021@gmail.com",
  phone: "07865 395111",
  phoneHref: "tel:+447865395111",
  whatsappHref: "https://wa.me/447865395111",
} as const

export const QUICK_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Areas we cover", href: "/areas" },
  { label: "Contact us", href: "/contact" },
] as const

// Agency credit in the footer.
export const TSN = { label: "TSN", title: "The Social Nexus", href: "https://thesocialnexus.co.uk/" } as const
