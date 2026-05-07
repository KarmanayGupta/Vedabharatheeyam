export type Service = {
  id: string;
  name: string;
  sanskritName: string;
  category: "Samskara" | "Homam" | "Wedding" | "Temple" | "Parihara" | "Special";
  duration: string;
  startingPrice: number;
  description: string;
};

export const services: Service[] = [
  { id: "ganapati-homam", name: "Ganapati Homam", sanskritName: "गणपति होमम्", category: "Homam", duration: "2 hrs", startingPrice: 5100, description: "Invoke Lord Ganesha to remove obstacles before any new beginning." },
  { id: "navagraha-homam", name: "Navagraha Homam", sanskritName: "नवग्रह होमम्", category: "Homam", duration: "3 hrs", startingPrice: 8500, description: "Pacify the nine planetary deities for harmony and prosperity." },
  { id: "aksharabhyasam", name: "Aksharabhyasam", sanskritName: "अक्षराभ्यासम्", category: "Samskara", duration: "1.5 hrs", startingPrice: 3100, description: "The sacred initiation of a child into the world of letters and learning." },
  { id: "anna-prasanna", name: "Anna Prasanna", sanskritName: "अन्नप्राशन", category: "Samskara", duration: "1.5 hrs", startingPrice: 3100, description: "First rice-feeding ceremony for an infant, marking nourishment & gratitude." },
  { id: "upanayanam", name: "Upanayanam", sanskritName: "उपनयनम्", category: "Samskara", duration: "Half day", startingPrice: 21000, description: "The sacred thread ceremony — initiation into Vedic study." },
  { id: "wedding", name: "Vedic Wedding", sanskritName: "विवाहः", category: "Wedding", duration: "Full day", startingPrice: 51000, description: "Complete traditional wedding rites including kanyadanam, saptapadi, and homam." },
  { id: "grihapravesam", name: "Grihapravesam", sanskritName: "गृहप्रवेशम्", category: "Samskara", duration: "3 hrs", startingPrice: 9100, description: "Housewarming ceremony to invoke auspiciousness in your new home." },
  { id: "prana-pratishtha", name: "Temple Prana Pratishtha", sanskritName: "प्राणप्रतिष्ठा", category: "Temple", duration: "1–3 days", startingPrice: 75000, description: "Consecration of murtis in a temple — performed by Agama acharyas." },
  { id: "pariharas", name: "Pariharas (Remedies)", sanskritName: "परिहाराः", category: "Parihara", duration: "Varies", startingPrice: 4100, description: "Tailored remedial rituals based on horoscope and family lineage." },
  { id: "rudra-homam", name: "Rudra Homam", sanskritName: "रुद्र होमम्", category: "Special", duration: "Half day", startingPrice: 18000, description: "Powerful Shiva-centric homam for health, peace and protection." },
];

export const findService = (id: string) => services.find((s) => s.id === id);
