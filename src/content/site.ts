/**
 * Single source of truth for all doctor information shown on the site.
 *
 * Every fact below comes from the doctor's own profile sheet (_source/data.pdf).
 * Anything that was NOT provided is marked with `PLACEHOLDER` and rendered as
 * "to be updated" on the site — replace the value here and it updates everywhere.
 */

export const PLACEHOLDER = null;

export const site = {
  url: "https://drasifiqbal.in",
  name: "Dr. Asif Iqbal",
  fullName: "Dr. Md Asif Iqbal",
  title: "Joint Replacement & Arthroscopic Surgeon",
  /** Shorter form for tight spaces (logo tagline). */
  titleShort: "Joint Replacement & Arthroscopy",
  degrees: "MBBS (WBUHS), MS Orthopaedics (Delhi)",
  degreesShort: "MBBS, MS (Ortho)",
  specialties: ["Trauma", "Arthroscopy", "Arthroplasty", "Spine"],
  region: "Malda, West Bengal",
  towns: ["Malda", "Samsi", "Chanchal"],
  languages: ["English", "Bengali", "Hindi"],

  phone: {
    display: "+91 76999 68449",
    tel: "+917699968449",
    whatsapp: "917699968449",
  },

  /** Not provided yet — add when available. */
  email: PLACEHOLDER as string | null,
  /** West Bengal Medical Council registration number (supplied by the client, Dec 2026). */
  wbmcRegistration: "79143" as string | null,

  /**
   * Google Business Profile. `review` opens the "write a review" box directly.
   * The printed QR card points to /review (redirect in next.config.ts), so never remove that path.
   */
  google: {
    review: "https://search.google.com/local/writereview?placeid=ChIJAwrPDvv_-jkREewYzt-IhR8",
    maps: "https://www.google.com/maps/place/?q=place_id:ChIJAwrPDvv_-jkREewYzt-IhR8",
  },

  /** Social profiles — leave null to hide the icon (no dummy links). */
  social: {
    facebook: "https://www.facebook.com/dr.md.asif.iqbal.ms.orthopedic" as string | null,
    instagram: "https://www.instagram.com/drasifiq/" as string | null,
    youtube: PLACEHOLDER as string | null,
  },
} as const;

/** Current hospital practice (supplied by the client, Dec 2026). */
export const hospital = {
  name: "DMR Mercy Hospital",
  town: "Malda",
  url: "https://dmrmercy.com",
  role: "Consultant & Operating Surgeon",
  summary: "Full-time orthopaedic OPD and operation theatre (OT) for planned and emergency surgery.",
  features: ["Modular OT with C-arm guided surgery", "Knee & hip replacement, arthroscopy and spine surgery", "Cashless / TPA desk for admission"],
};

/** Earlier hospital experience. */
export const pastExperience = {
  department: "Department of Orthopaedics",
  institution: "Malda Medical College & Hospital",
};

export const membership = {
  short: "WBOA",
  name: "West Bengal Orthopaedic Association",
};

export type Education = {
  degree: string;
  field: string;
  awardedBy: string;
  /** Institution & year — not provided yet. */
  details: string | null;
};

export const education: Education[] = [
  {
    degree: "MS",
    field: "Orthopaedics",
    awardedBy: "Delhi",
    details: PLACEHOLDER,
  },
  {
    degree: "MBBS",
    field: "Bachelor of Medicine & Bachelor of Surgery",
    awardedBy: "West Bengal University of Health Sciences (WBUHS)",
    details: PLACEHOLDER,
  },
];

export type FAQ = { q: string; a: string };

export type Specialty = {
  id: "trauma" | "arthroscopy" | "arthroplasty" | "spine";
  slug: string;
  title: string;
  kicker: string;
  /** Verified one-line description (from the doctor's profile sheet). */
  description: string;
  focus: string[];
  seoTitle: string;
  seoDescription: string;
  /** General patient education — not claims about outcomes. */
  overview: string;
  conditions: string[];
  whenToSee: string[];
  approach: { title: string; body: string }[];
  faqs: FAQ[];
  image: string;
  imageAlt: string;
};

export const specialties: Specialty[] = [
  {
    id: "trauma",
    slug: "trauma-fracture-care",
    title: "Trauma & Fracture Care",
    kicker: "Bone & injury",
    description:
      "Management of complex fractures, polytrauma, peri-articular injuries and post-traumatic limb reconstruction.",
    focus: ["Complex fractures", "Polytrauma", "Peri-articular injuries", "Limb reconstruction"],
    seoTitle: "Fracture & Trauma Treatment in Malda",
    seoDescription:
      "Fracture and trauma care by Dr. Asif Iqbal, Joint Replacement & Arthroscopic Surgeon in Malda: complex fractures, polytrauma, fractures near joints and post-traumatic limb reconstruction. Consultations in Malda, Samsi and Chanchal.",
    overview:
      "Broken bones and injuries from falls, road accidents or sports need the right treatment early, so the bone heals in the correct position and the limb regains its strength and movement. Dr. Asif Iqbal manages simple and complex fractures, injuries around joints, multiple injuries (polytrauma) and the after-effects of old injuries that did not heal well.",
    conditions: [
      "Simple and complex fractures of the arm, leg, hip and wrist",
      "Fractures in or around joints (peri-articular injuries)",
      "Multiple injuries after accidents (polytrauma)",
      "Fractures that have not healed or healed out of position",
      "Post-traumatic limb reconstruction",
    ],
    whenToSee: [
      "Severe pain, swelling or bruising after a fall, accident or sports injury",
      "A limb that looks bent or deformed, or that you cannot put weight on",
      "Numbness, tingling or coldness below the injured area",
      "An old fracture that still hurts, is weak or has healed crooked",
    ],
    approach: [
      { title: "Examination & imaging", body: "A careful clinical examination with X-rays and, where needed, a CT scan to understand the exact injury." },
      { title: "Non-surgical care where suitable", body: "Many fractures heal well with a plaster cast, splint or brace and regular follow-up." },
      { title: "Surgical fixation when needed", body: "Displaced or unstable fractures may need surgery to fix the bone in the right position." },
      { title: "Recovery & rehabilitation", body: "Follow-up visits and guidance on exercises and activity, so you return to daily life safely." },
    ],
    faqs: [
      { q: "Does every fracture need surgery?", a: "No. Many fractures heal with a cast, splint or brace. Surgery is advised when the bone is displaced, unstable or involves a joint. The right option is decided after examination and X-rays." },
      { q: "What should I do immediately after an injury?", a: "Keep the injured part still and supported, apply a cold pack wrapped in cloth, and seek medical care. For severe injuries, heavy bleeding or loss of sensation, go to the nearest emergency department." },
      { q: "What should I bring to the consultation?", a: "Bring any X-rays, CT/MRI scans and reports you already have, along with a list of medicines you take." },
    ],
    image: "/images/dr-asif-iqbal-surgeon-scrubs.jpg",
    imageAlt: "Dr. Asif Iqbal, orthopaedic surgeon, in surgical scrubs",
  },
  {
    id: "arthroscopy",
    slug: "arthroscopy",
    title: "Arthroscopy",
    kicker: "Keyhole joint surgery",
    description:
      "Minimally invasive keyhole joint surgery for sports injuries, ligament tears (ACL / PCL) and meniscus repair.",
    focus: ["Sports injuries", "ACL / PCL tears", "Meniscus repair"],
    seoTitle: "Arthroscopy & ACL / Meniscus Treatment in Malda",
    seoDescription:
      "Arthroscopic (keyhole) joint surgery by Dr. Asif Iqbal in Malda for sports injuries, ACL and PCL ligament tears and meniscus tears. Book a consultation in Malda, Samsi or Chanchal.",
    overview:
      "Arthroscopy is keyhole surgery: the surgeon looks inside the joint through a small camera and treats the problem through small incisions. It is commonly used for sports injuries of the knee, such as torn ligaments (ACL / PCL) and meniscus tears.",
    conditions: [
      "ACL (anterior cruciate ligament) tears",
      "PCL (posterior cruciate ligament) tears",
      "Meniscus tears",
      "Sports injuries of the knee and other joints",
    ],
    whenToSee: [
      "Your knee gives way or feels unstable, especially on turning",
      "Locking, catching or clicking in the knee",
      "Swelling after a twisting injury",
      "Pain that stops you playing sport or climbing stairs",
    ],
    approach: [
      { title: "Examination & MRI", body: "Specific clinical tests of the joint, usually with an MRI scan, to confirm which structure is injured." },
      { title: "Physiotherapy where suitable", body: "Some ligament and meniscus problems improve with a structured strengthening programme." },
      { title: "Arthroscopic (keyhole) surgery", body: "When surgery is needed, the repair or reconstruction is done through small incisions." },
      { title: "Rehabilitation", body: "A step-by-step plan to rebuild strength and return to work and sport." },
    ],
    faqs: [
      { q: "What is keyhole surgery?", a: "Arthroscopy uses a small camera and instruments inserted through small cuts around the joint, instead of one large opening." },
      { q: "Does every ligament tear need surgery?", a: "Not always. The decision depends on the type of tear, your symptoms, age and activity level. Dr. Iqbal will explain the options after examining you." },
      { q: "Which scans should I bring?", a: "Bring any MRI, X-rays and reports of the affected joint if you have them." },
    ],
    image: "/images/dr-asif-iqbal-knee-consultation.jpg",
    imageAlt: "Dr. Asif Iqbal explaining a knee joint model",
  },
  {
    id: "arthroplasty",
    slug: "joint-replacement",
    title: "Arthroplasty",
    kicker: "Joint replacement",
    description:
      "Primary and revision joint replacement procedures for advanced knee, hip and shoulder arthritis.",
    focus: ["Knee replacement", "Hip replacement", "Shoulder replacement", "Revision surgery"],
    seoTitle: "Knee, Hip & Shoulder Joint Replacement in Malda",
    seoDescription:
      "Joint replacement (arthroplasty) by Dr. Asif Iqbal, Joint Replacement & Arthroscopic Surgeon in Malda, for advanced knee, hip and shoulder arthritis, including revision joint replacement.",
    overview:
      "When arthritis badly damages a joint, everyday activities like walking, climbing stairs or sleeping can become painful. Joint replacement (arthroplasty) replaces the worn joint surfaces with artificial components. Dr. Asif Iqbal performs primary and revision replacement for the knee, hip and shoulder.",
    conditions: [
      "Advanced knee arthritis",
      "Hip arthritis",
      "Shoulder arthritis",
      "Worn or failed previous joint replacements (revision surgery)",
    ],
    whenToSee: [
      "Joint pain that limits walking, climbing stairs or sleep",
      "Stiffness or reduced movement in the knee, hip or shoulder",
      "Pain that continues despite medicines and physiotherapy",
      "A joint that is becoming visibly bent or deformed",
    ],
    approach: [
      { title: "Assessment & X-rays", body: "An examination and X-rays to judge how much the joint is affected." },
      { title: "Non-surgical options first", body: "Medicines, physiotherapy, weight management and activity changes are considered before surgery." },
      { title: "Joint replacement when needed", body: "For advanced arthritis, primary or revision replacement of the knee, hip or shoulder." },
      { title: "Recovery plan", body: "Guidance on walking, exercises and follow-up after surgery." },
    ],
    faqs: [
      { q: "Is joint replacement the only option for arthritis?", a: "No. Early and moderate arthritis is usually managed without surgery. Replacement is considered when arthritis is advanced and other treatments no longer help." },
      { q: "What is revision surgery?", a: "Revision surgery replaces an earlier joint replacement that has worn out, loosened or is causing problems." },
      { q: "What should I bring?", a: "Recent X-rays of the joint, any previous surgery records, and a list of your medicines and health conditions." },
    ],
    image: "/images/dr-asif-iqbal-white-coat.jpg",
    imageAlt: "Dr. Asif Iqbal in his consultation room",
  },
  {
    id: "spine",
    slug: "spine-care",
    title: "Spine Care",
    kicker: "Back & neck",
    description:
      "Comprehensive evaluation and treatment of disc prolapse, degenerative spine conditions and spinal trauma.",
    focus: ["Disc prolapse", "Degenerative spine", "Spinal trauma"],
    seoTitle: "Back Pain, Slipped Disc & Spine Treatment in Malda",
    seoDescription:
      "Spine care by Dr. Asif Iqbal in Malda: evaluation and treatment of disc prolapse (slipped disc), degenerative spine conditions and spinal injuries.",
    overview:
      "Back and neck pain are very common, and most cases improve with the right guidance. Some problems, like a disc prolapse (slipped disc), wear-and-tear changes or injuries to the spine, need specialist evaluation. Dr. Asif Iqbal provides a full assessment and explains which treatment suits you.",
    conditions: [
      "Disc prolapse (slipped disc) in the lower back or neck",
      "Degenerative (wear-and-tear) spine conditions",
      "Spinal injuries and fractures (spinal trauma)",
    ],
    whenToSee: [
      "Back or neck pain spreading into the arms or legs",
      "Numbness, tingling or weakness in the arms or legs",
      "Back pain after a fall or accident",
      "Pain that does not settle after a few weeks",
    ],
    approach: [
      { title: "Detailed evaluation", body: "A physical and neurological examination, with X-ray or MRI where needed." },
      { title: "Non-surgical care", body: "Most back problems are treated with medicines, physiotherapy and posture and activity advice." },
      { title: "Surgery when required", body: "Surgery is considered for specific problems, such as nerve compression that does not improve." },
      { title: "Follow-up", body: "Regular reviews to track recovery and adjust treatment." },
    ],
    faqs: [
      { q: "Does a slipped disc always need surgery?", a: "No. Most disc prolapses improve with non-surgical treatment. Surgery is considered only in selected cases." },
      { q: "When is back pain an emergency?", a: "Seek emergency care immediately for back pain with loss of bladder or bowel control, numbness around the private parts, or sudden weakness in the legs." },
      { q: "Which reports should I bring?", a: "Bring any spine X-rays, MRI scans and reports, and a list of the medicines you take." },
    ],
    image: "/images/dr-asif-iqbal-studio-portrait.jpg",
    imageAlt: "Portrait of Dr. Asif Iqbal",
  },
];

export const specialtyBySlug = (slug: string) => specialties.find((s) => s.slug === slug);

export type Session = { days: string[]; time: string };

/** Consultation locations: towns and their weekly OPD timings. */
export type Chamber = { name: string; address: string };

export type Location = {
  town: string;
  slug: string;
  sessions: Session[];
  /** Chambers in this town (supplied by the client, Dec 2026). */
  chambers: Chamber[];
  /** District, for addresses. */
  district: string;
  /** No fixed weekly OPD: patients call to ask for the timing. */
  byCall?: boolean;
};

/** Shown wherever a location has no fixed timings. */
export const BY_CALL_TEXT = "Timings vary · call to confirm before visiting";

export const locations: Location[] = [
  {
    town: "Malda",
    slug: "malda",
    sessions: [{ days: ["Sun", "Tue", "Thu"], time: "5:00 PM – 8:00 PM" }],
    chambers: [{ name: "Maa Tara Medicine (Roy Health Care)", address: "B.G. Road, Mokdumpur, Malda Town" }],
    district: "Malda",
  },
  {
    town: "Samsi",
    slug: "samsi",
    sessions: [
      { days: ["Mon", "Wed", "Fri"], time: "4:00 PM – 6:00 PM" },
      { days: ["Sun", "Tue", "Thu"], time: "2:00 PM – 4:00 PM" },
    ],
    chambers: [
      { name: "AMR Polyclinic & Pharmacy", address: "Beside Samsi Hospital, Samsi, Malda" },
      { name: "Moti Pharmacy", address: "Main Market Area, Samsi, Malda" },
    ],
    district: "Malda",
  },
  {
    town: "Chanchal",
    slug: "chanchal",
    sessions: [{ days: ["Mon", "Wed", "Fri"], time: "2:00 PM – 4:00 PM" }],
    chambers: [
      { name: "Ara Pharmacy", address: "Behind Chanchal Sub-Divisional Hospital, beside MMC Nursing Home, Chanchal" },
    ],
    district: "Malda",
  },
  {
    town: "Dhulian",
    slug: "dhulian",
    sessions: [],
    chambers: [{ name: "Dhuliyan Nursing Home", address: "Dhulian, Murshidabad" }],
    district: "Murshidabad",
    byCall: true,
  },
];

export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/locations", label: "Locations" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

/** General patient questions (site-wide FAQ page). */
export const generalFaqs: FAQ[] = [
  { q: "How do I book an appointment with Dr. Asif Iqbal?", a: `Call or WhatsApp the appointment helpline on ${"+91 76999 68449"}. The team will help you choose a location and day. You can also send an enquiry from the contact page.` },
  { q: "Where does Dr. Iqbal consult and operate?", a: "Dr. Iqbal is a full-time Consultant & Operating Surgeon at DMR Mercy Hospital, Malda, where planned and emergency surgeries are done. He also holds weekly OPD chambers in Malda Town, Samsi and Chanchal. Chamber names, days and timings are listed on the Locations page." },
  { q: "What are the consultation timings?", a: "Malda: Sunday, Tuesday and Thursday, 5:00 PM – 8:00 PM. Samsi: Monday, Wednesday and Friday, 4:00 PM – 6:00 PM, and Sunday, Tuesday and Thursday, 2:00 PM – 4:00 PM. Chanchal: Monday, Wednesday and Friday, 2:00 PM – 4:00 PM. Timings may change on holidays, so please call to confirm." },
  { q: "What should I bring to my first visit?", a: "Bring previous X-rays, MRI or CT scans and reports, discharge summaries if any, and a list of the medicines you take. Wear loose clothing so the affected joint or limb can be examined." },
  { q: "Which conditions does Dr. Iqbal treat?", a: "Fractures and injuries, sports injuries such as ACL, PCL and meniscus tears, knee, hip and shoulder arthritis needing joint replacement, and spine problems such as disc prolapse." },
  { q: "Does every orthopaedic problem need surgery?", a: "No. Many bone, joint and spine problems are treated without surgery. Dr. Iqbal offers both surgical and non-surgical treatment and will explain the options suited to you." },
  { q: "Which languages does Dr. Iqbal speak?", a: "English, Bengali and Hindi." },
  { q: "What should I do in an emergency?", a: "For severe injuries, a suspected fracture with deformity, heavy bleeding or loss of sensation, go directly to the nearest hospital emergency department." },
];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.phone.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;


/**
 * Certifications, fellowships, awards, publications — none were provided.
 * Add entries here and the "Certifications & achievements" block appears automatically.
 */
export const achievements: { title: string; detail?: string; year?: string }[] = [];
