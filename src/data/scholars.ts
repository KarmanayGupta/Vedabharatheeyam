import s1 from "@/assets/scholar-1.jpg";
import s2 from "@/assets/scholar-2.jpg";
import s3 from "@/assets/scholar-3.jpg";

export type Scholar = {
  id: string;
  name: string;
  title: string;
  image: string;
  tradition: string;
  languages: string[];
  location: string;
  experience: number;
  rating: number;
  reviews: number;
  services: string[];
  bio: string;
  verified: boolean;
};

export const scholars: Scholar[] = [
  {
    id: "sri-venkatesha-sastrigal",
    name: "Sri Venkatesha Sastrigal",
    title: "Veda Pandit, Krishna Yajur Veda",
    image: s1,
    tradition: "Smartha",
    languages: ["Sanskrit", "Tamil", "Telugu", "English"],
    location: "Kanchipuram, Tamil Nadu",
    experience: 38,
    rating: 4.9,
    reviews: 412,
    services: ["Ganapati Homam", "Navagraha Homam", "Wedding", "Aksharabhyasam", "Grihapravesam"],
    bio: "A 5th-generation Vedic scholar trained at the Kanchi Mutt Paatasaala. Known for his precise chanting and patient guidance for first-time families.",
    verified: true,
  },
  {
    id: "sri-narayana-bhat",
    name: "Sri Narayana Bhat",
    title: "Agama Acharya, Srivaishnava",
    image: s2,
    tradition: "Srivaishnava",
    languages: ["Sanskrit", "Kannada", "Telugu", "Hindi"],
    location: "Udupi, Karnataka",
    experience: 26,
    rating: 4.8,
    reviews: 287,
    services: ["Sudarshana Homam", "Upanayanam", "Anna Prasanna", "Temple Prana Pratishtha", "Pariharas"],
    bio: "Trained in Pancharatra Agama, Sri Bhat conducts both household and temple consecrations across South India and abroad.",
    verified: true,
  },
  {
    id: "smt-lakshmi-devi",
    name: "Smt. Lakshmi Devi",
    title: "Sanskrit Acharya & Story Teller",
    image: s3,
    tradition: "Smartha",
    languages: ["Sanskrit", "Hindi", "English", "Marathi"],
    location: "Varanasi, Uttar Pradesh",
    experience: 18,
    rating: 5.0,
    reviews: 198,
    services: ["Sanskrit Classes", "Bala Samskara", "Sloka Learning", "Story Sessions"],
    bio: "Sanskrit teacher and storyteller. Guides children and adults through the Itihasas, Puranas and foundational shlokas with warmth and clarity.",
    verified: true,
  },
];

export const findScholar = (id: string) => scholars.find((s) => s.id === id);
