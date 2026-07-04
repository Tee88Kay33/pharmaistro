export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Dr. Amara Okafor, PharmD",
    role: "Pharmacist, Community Retail",
    quote:
      "I went from being skeptical of AI to using it every shift for patient handouts and drug interaction summaries. Pharmaistro explained the 'why' before the 'how,' which is exactly what I needed.",
  },
  {
    name: "Marcus Webb, CPhT",
    role: "Pharmacy Technician, Hospital Outpatient",
    quote:
      "The admin automation course alone saved me a few hours a week on scheduling and inventory notes. Everything is taught in plain language — no computer science background needed.",
  },
  {
    name: "Priya Shah",
    role: "PharmD Candidate, Class of 2027",
    quote:
      "As a student, I wanted to walk into rotations already comfortable with AI tools. The courses gave me a real framework for using them responsibly, not just a list of apps to download.",
  },
];

export const stats = [
  { label: "Learners trained", value: "12,400+" },
  { label: "Courses available", value: "8" },
  { label: "Satisfaction rate", value: "96%" },
  { label: "Avg. course rating", value: "4.8/5" },
];
