export type Story = {
  id: string;
  title: string;
  ageRange: string;
  duration: string;
  source: string;
  moral: string;
  description: string;
};

export const stories: Story[] = [
  { id: "krishna-butter", title: "Little Krishna and the Butter Pot", ageRange: "3–6", duration: "6 min", source: "Bhagavata Purana", moral: "Joy in simplicity", description: "The mischievous tales of baby Krishna in Vrindavan." },
  { id: "ganesha-mango", title: "Ganesha and the Magic Mango", ageRange: "4–7", duration: "8 min", source: "Shiva Purana", moral: "Wisdom over speed", description: "How clever Ganesha won the divine fruit by circling his parents." },
  { id: "dhruva", title: "The Star Boy Dhruva", ageRange: "6–10", duration: "11 min", source: "Vishnu Purana", moral: "Devotion & determination", description: "A young prince who became the unmoving Pole Star." },
  { id: "prahlada", title: "Prahlada and Narasimha", ageRange: "7–11", duration: "12 min", source: "Bhagavata Purana", moral: "Faith protects", description: "How the Lord protected his little devotee Prahlada." },
  { id: "hanuman-childhood", title: "Hanuman and the Sun", ageRange: "5–9", duration: "9 min", source: "Ramayana", moral: "Strength with humility", description: "The day little Hanuman tried to swallow the sun." },
  { id: "shravana", title: "Shravana Kumar", ageRange: "8–12", duration: "10 min", source: "Ramayana", moral: "Honour your parents", description: "The devoted son who carried his blind parents on a pilgrimage." },
];
