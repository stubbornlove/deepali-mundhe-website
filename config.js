/**
 * Site configuration for Deepali Mundhe Unscripted.
 * Update `razorpayUrl` and pricing fields before going live with paid batches.
 */
window.DM_CONFIG = {
  brand: {
    name: "Deepali Mundhe Unscripted",
    shortName: "DM Unscripted",
    monogram: "DM",
    tagline: "Kitaabon ka safar, dil ki baatein aur thodi si masti — All Unscripted.",
    youtubeUrl: "https://www.youtube.com/@DeepaliMundheunscripted",
    telegramMain: "https://t.me/Dm_unscripted",
    telegramLibrary: "https://t.me/ssc_library21",
    email: "deepalimundhe21@gmail.com"
  },

  stats: [
    { value: "1.27K+", label: "YouTube Family" },
    { value: "119+", label: "Strategy & Study Videos" },
    { value: "156K+", label: "Total Views" },
    { value: "41+", label: "Topic-Wise MCQ Sessions" }
  ],

  tracks: {
    ssc: {
      id: "ssc",
      badge: "SSC Exams",
      title: "SSC CGL 2027 – Beginners Target Series",
      subtitle: "Built for serious beginners who want daily structure, zero overwhelm, and consistent accountability.",
      duration: "6 Months",
      startDate: "1st January 2027",
      prePrice: "₹299",
      launchPrice: "₹399",
      priceNote: "Pre-admission batch price • Limited serious aspirants",
      razorpayUrl: "", // Paste Razorpay payment link here when ready; empty falls back to Telegram registration
      features: [
        "Daily Subject-Wise Targets (English, GK/GS, Quant & Reasoning)",
        "Zero-to-Advanced English & Vocab Roadmap",
        "Curated Booklist & Selected Study Resources (No PDF hoarding)",
        "Topic-Wise MCQ & PYQ Practice Schedule",
        "Weekly Consistency Check-ins & Doubt Support",
        "Private Focused Telegram Community"
      ]
    },
    railway: {
      id: "railway",
      badge: "Railway Exams",
      title: "RRB NTPC – 20-Day High-Yield Target Track",
      subtitle: "Fast-track revision, hot-topic GS/Biology coverage, and shift-wise exam analysis for SSC & Railway aspirants.",
      duration: "20 Days + Shift Updates",
      startDate: "Rolling Batches",
      prePrice: "Free",
      launchPrice: "Telegram",
      priceNote: "Open on @Dm_unscripted & YouTube",
      razorpayUrl: "",
      directJoinUrl: "https://t.me/Dm_unscripted",
      features: [
        "Latest RRB NTPC Shift-Wise Hot Topics & Exam Reviews",
        "20-Day Rapid GK/GS & Biology Revision Plan",
        "Fatman Topic-Wise MCQ Practice Sessions",
        "Overlap Strategy for SSC + Railway Aspirants",
        "Free PDF Notes & Daily Quiz Updates on Telegram"
      ]
    }
  },

  videos: [
    {
      id: "HMORJANR07g",
      tag: "SSC CGL 2027",
      title: "SSC CGL 2027 English Strategy | Zero to Advanced",
      duration: "10:25",
      views: "2.1K views"
    },
    {
      id: "Bs2icZVq2QM",
      tag: "RRB NTPC 2026",
      title: "RRB NTPC 2026 Exam Review | 23 Dec Hot Topics",
      duration: "9:05",
      views: "1.6K views"
    },
    {
      id: "YOhdBVAnHtw",
      tag: "Book Review",
      title: "Vocab Pro by Aman Sir Book Review | Worth ₹450?",
      duration: "14:44",
      views: "6.3K views"
    },
    {
      id: "s64kKVc34rs",
      tag: "SSC CHSL 2026",
      title: "SSC CHSL 2026: 100 se 140+ Score High-Weightage Topics",
      duration: "9:33",
      views: "2.9K views"
    },
    {
      id: "ohYMLJvN8SE",
      tag: "GK / GS",
      title: "SSC CHSL 2026: Must-Do GK/GS Topics Analysis",
      duration: "19:00",
      views: "1.3K views"
    },
    {
      id: "AWP-ZzW-S3M",
      tag: "Comparison",
      title: "BlackBook vs Vocab Pro | Which Is Better for SSC?",
      duration: "6:16",
      views: "1.8K views"
    }
  ],

  playlists: [
    {
      title: "Fatman Topic-Wise MCQ Quiz Sessions",
      meta: "41 Videos • SSC / Railway / PCS",
      url: "https://www.youtube.com/playlist?list=PLUaffXcwXStY"
    },
    {
      title: "My 60 Days Challenge Series (SSC CGL)",
      meta: "11 Videos • Daily Accountability",
      url: "https://www.youtube.com/playlist?list=PL_FqLmY-t-NdDtsdwAOcYtWyQkLzrjGRR"
    },
    {
      title: "All Book Reviews & Comparisons",
      meta: "3 Videos • Honest Aspirant Verdicts",
      url: "https://www.youtube.com/playlist?list=PLAs4sNnI-XBw"
    },
    {
      title: "SSC English PYQ Series",
      meta: "3 Videos • Previous Year Practice",
      url: "https://www.youtube.com/playlist?list=PLBS0oYTn5TWg"
    }
  ]
};
