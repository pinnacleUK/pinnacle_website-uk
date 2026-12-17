/*
 * Approved copy from content/site-content.md. Edit wording here, not in components.
 * Anything in [SQUARE BRACKETS] is a placeholder still needed from the client
 * (see content/placeholders.md).
 */

export const HERO = {
  badge: "Now applying: January & February intakes",
  subtext:
    "Whether your visa is ending soon or you're applying from home, we get you into a UK university, with free admission support and visa guidance from our London team.",
  rollingWords: ["BPP.", "ULaw.", "Arden."],
  rollingWordsLabel: "BPP, the University of Law or Arden.",
  pills: ["£0 service charge", "Office in London E11", "Application to visa"],
  floatingTags: ["No interview in most cases", "Flexible instalments"],
  badgeText: "FREE ADMISSION SUPPORT · LONDON BASED · ",
} as const;

export const TAPE_UNIVERSITIES = [
  "BPP University",
  "The University of Law",
  "Arden University",
  "London South Bank",
  "Aston University",
  "University of Greenwich",
  "University of Chester",
  "University of Brighton",
  "Northumbria University",
  "Anglia Ruskin",
] as const;

export const TAPE_SELLING_POINTS = [
  "£0 service charge",
  "No interview in most cases",
  "Monthly intakes",
  "Flexible instalments",
  "London office",
] as const;

export const SERVICES = [
  { title: "Course selection", text: "Helping you choose the right course and university." },
  { title: "Application processing", text: "Complete support with forms, documents and deadlines." },
  { title: "Interview preparation", text: "Practice and guidance if your course needs an interview." },
  { title: "Visa assistance", text: "Step-by-step support with your student visa." },
] as const;

export const STEPS = [
  { title: "Free consultation", text: "Tell us about your visa, studies and goals." },
  { title: "Choose your course", text: "We shortlist universities and intakes that fit." },
  { title: "Apply & get your offer", text: "We prepare and submit your application with you." },
  { title: "Deposit & CAS", text: "Pay your deposit and receive your CAS." },
  { title: "Visa & enrolment", text: "Guidance through your visa and start date." },
] as const;

export const ABOUT = {
  heading: "Built for students who are already here",
  text: "Most agencies focus on students abroad. We specialise in students in the UK who need their next course fast. Pinnacle Study Connect UK is the London office of Pinnacle Consultancy Group, with our group office in Bangladesh supporting international applicants.",
  trustPills: [
    "Company No. [COMPANY NO.]",
    "ICO [ICO NO.]",
    "British Council agent training [ONLY IF COMPLETED]",
  ],
} as const;

export const DESTINATIONS = [
  "USA",
  "Canada",
  "Australia",
  "New Zealand",
  "Ireland",
  "Europe",
  "Somewhere else",
] as const;

export const FAQS = [
  {
    q: "Is your service really free?",
    a: "Yes. We do not charge students for admission support, before or after your visa.",
  },
  {
    q: "My visa is ending soon. Can I still apply?",
    a: "Often, yes, depending on your current visa and study history. Some courses have monthly intakes. Message us with your visa end date and we will check your options for free.",
  },
  {
    q: "Do I need IELTS?",
    a: "It depends on the university and your previous studies. Some universities accept other English tests or previous UK study. We will tell you what applies to you.",
  },
  {
    q: "Can I pay my fees in instalments?",
    a: "Several universities offer flexible instalments after your deposit. We will explain the payment plan for each option.",
  },
  {
    q: "Do I have to attend an interview?",
    a: "Many universities do not require an interview for most onshore applicants. We will tell you if your chosen course needs one and help you prepare.",
  },
] as const;

export const QUALIFICATIONS = [
  "HSC / A-levels",
  "Diploma / Foundation",
  "Bachelor's degree",
  "Master's degree",
  "Other",
] as const;

export const INTAKE_OPTIONS = [
  { value: "asap", label: "As soon as possible" },
  { value: "Jan 2027", label: "January 2027" },
  { value: "Feb 2027", label: "February 2027" },
  { value: "Sep 2027", label: "September 2027" },
] as const;

export const IELTS_OPTIONS = [
  { value: "", label: "Not taken yet" },
  { value: "5.5", label: "5.5" },
  { value: "6", label: "6.0" },
  { value: "6.5", label: "6.5" },
  { value: "7", label: "7.0 or above" },
] as const;

export const GAP_OPTIONS = [
  { value: "0", label: "No gap" },
  { value: "1", label: "1 year" },
  { value: "2", label: "2 years" },
  { value: "3", label: "3 years" },
  { value: "4", label: "4 years" },
  { value: "5", label: "5 years" },
  { value: "7", label: "6 to 8 years" },
  { value: "10", label: "9 to 10 years" },
  { value: "11", label: "More than 10 years" },
] as const;

/** Featured on the homepage carousel after the onshore offers (same list as the design). */
export const CAROUSEL_SLUGS_FROM_BANGLADESH_LIST = [
  "london-south-bank-university",
  "aston-university-london",
  "university-of-greenwich",
  "university-of-hertfordshire",
  "northumbria-university",
  "anglia-ruskin-university-london",
  "university-of-chester",
  "ulster-university-london-birmingham-manchester",
  "university-of-bradford",
  "regent-college-london",
  "university-of-gloucestershire",
  "university-of-east-london",
] as const;

export const NO_IELTS_NOTE =
  "No IELTS yet? No problem. Many of these universities also accept PTE, Duolingo, OIETC or other English tests. We'll tell you which one fits.";

export const GUIDE_DISCLAIMER =
  "A guide only, based on entry requirements for applicants from Bangladesh for 2027. Requirements vary by course and change often, and some universities have extra conditions. We confirm everything before you apply.";
