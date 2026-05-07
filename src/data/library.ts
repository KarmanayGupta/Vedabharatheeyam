// export type LibraryItem = {
//   id: string;
//   title: string;
//   type: "PDF" | "Audio";
//   category: string;
//   language: string;
//   duration?: string;
//   pages?: number;
//   description: string;
// };

// export const library: LibraryItem[] = [
//   { id: "rudram", title: "Sri Rudram with Meaning", type: "PDF", category: "Veda", language: "Sanskrit / English", pages: 48, description: "The complete Sri Rudram chamakam with verse-by-verse translation." },
//   { id: "vishnu-sahasranama", title: "Vishnu Sahasranama", type: "Audio", category: "Stotram", language: "Sanskrit", duration: "32 min", description: "Traditional rendition of the 1000 names of Vishnu by Sri Venkatesha Sastrigal." },
//   { id: "bhagavad-gita", title: "Bhagavad Gita — All 18 Chapters", type: "PDF", category: "Itihasa", language: "Sanskrit / English", pages: 320, description: "Complete Gita with original verses and modern commentary." },
//   { id: "lalita-sahasranama", title: "Lalita Sahasranama", type: "Audio", category: "Stotram", language: "Sanskrit", duration: "44 min", description: "Devi recitation, suitable for daily parayana." },
//   { id: "panchayatana-puja", title: "Panchayatana Puja Vidhi", type: "PDF", category: "Ritual Manual", language: "Sanskrit / Tamil", pages: 24, description: "Step-by-step guide for daily home worship of the five deities." },
//   { id: "vedasukta", title: "Veda Suktam Collection", type: "Audio", category: "Veda", language: "Sanskrit", duration: "1 hr 12 min", description: "Purusha, Sri, Narayana, Durga and Bhu Suktas chanted traditionally." },
//   { id: "sandhyavandanam", title: "Sandhyavandanam Manual", type: "PDF", category: "Ritual Manual", language: "Sanskrit / English", pages: 36, description: "Krishna Yajur Veda Sandhyavandanam with mantras and procedure." },
//   { id: "hanuman-chalisa", title: "Hanuman Chalisa", type: "Audio", category: "Stotram", language: "Hindi / Sanskrit", duration: "9 min", description: "Daily devotional recitation in classical style." },
// ];



export type LibraryItem = {
  id: string;
  title: string;
  type: "PDF" | "Audio";
  category: string;
  language: string;
  duration?: string;
  pages?: number;
  description: string;

  // FILE URLS
  pdfUrl?: string;
  audioUrl?: string;
};

export const library: LibraryItem[] = [
  // =========================
  // PDF ITEMS
  // =========================

  {
    id: "rudram",
    title: "Sri Rudram with Meaning",
    type: "PDF",
    category: "Veda",
    language: "Sanskrit / English",
    pages: 48,
    description:
      "The complete Sri Rudram chamakam with verse-by-verse translation.",

    // FILE LOCATION:
    // public/pdfs/rudram.pdf
    pdfUrl: "/pdfs/rudram.pdf",
  },

  {
    id: "bhagavad-gita",
    title: "Bhagavad Gita — All 18 Chapters",
    type: "PDF",
    category: "Itihasa",
    language: "Sanskrit / English",
    pages: 320,
    description:
      "Complete Gita with original verses and modern commentary.",

    // FILE LOCATION:
    // public/pdfs/bhagavad-gita.pdf
    pdfUrl: "/pdfs/bhagavad-gita.pdf",
  },

  {
    id: "panchayatana-puja",
    title: "Panchayatana Puja Vidhi",
    type: "PDF",
    category: "Ritual Manual",
    language: "Sanskrit / Tamil",
    pages: 24,
    description:
      "Step-by-step guide for daily home worship of the five deities.",

    // FILE LOCATION:
    // public/pdfs/panchayatana-puja.pdf
    pdfUrl: "/pdfs/panchayatana-puja.pdf",
  },

  {
    id: "sandhyavandanam",
    title: "Sandhyavandanam Manual",
    type: "PDF",
    category: "Ritual Manual",
    language: "Sanskrit / English",
    pages: 36,
    description:
      "Krishna Yajur Veda Sandhyavandanam with mantras and procedure.",

    // FILE LOCATION:
    // public/pdfs/sandhyavandanam.pdf
    pdfUrl: "/pdfs/sandhyavandanam.pdf",
  },

  // =========================
  // AUDIO ITEMS
  // =========================

  {
    id: "vishnu-sahasranama",
    title: "Vishnu Sahasranama",
    type: "Audio",
    category: "Stotram",
    language: "Sanskrit",
    duration: "32 min",
    description:
      "Traditional rendition of the 1000 names of Vishnu by Sri Venkatesha Sastrigal.",

    // FILE LOCATION:
    // public/audio/vishnu-sahasranama.mp3
    audioUrl: "/audio/vishnu-sahasranama.mp3",
  },

  {
    id: "lalita-sahasranama",
    title: "Lalita Sahasranama",
    type: "Audio",
    category: "Stotram",
    language: "Sanskrit",
    duration: "44 min",
    description:
      "Devi recitation, suitable for daily parayana.",

    // FILE LOCATION:
    // public/audio/lalita-sahasranama.mp3
    audioUrl: "/audio/lalita-sahasranama.mp3",
  },

  {
    id: "vedasukta",
    title: "Veda Suktam Collection",
    type: "Audio",
    category: "Veda",
    language: "Sanskrit",
    duration: "1 hr 12 min",
    description:
      "Purusha, Sri, Narayana, Durga and Bhu Suktas chanted traditionally.",

    // FILE LOCATION:
    // public/audio/veda-suktam.mp3
    audioUrl: "/audio/veda-suktam.mp3",
  },

  {
    id: "hanuman-chalisa",
    title: "Hanuman Chalisa",
    type: "Audio",
    category: "Stotram",
    language: "Hindi / Sanskrit",
    duration: "9 min",
    description:
      "Daily devotional recitation in classical style.",

    // FILE LOCATION:
    // public/audio/hanuman-chalisa.mp3
    audioUrl: "/audio/hanuman-chalisa.mp3",
  },
];