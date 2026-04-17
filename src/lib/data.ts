// ========== TRAINERS ==========
export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string;
  category: string;
  experience: string;
  bio: string;
  image: string;
}

export const trainers: Trainer[] = [
  {
    id: "1",
    name: "Arjun Mehta",
    role: "Master Coach",
    specialization: "Hypertrophy & Strength",
    category: "Hypertrophy",
    experience: "12 years",
    bio: "Specializing in mechanical tension and metabolic stress protocols for advanced physique development.",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&h=800&fit=crop&crop=faces",
  },
  {
    id: "2",
    name: "Priya Sharma",
    role: "Performance Dir.",
    specialization: "Athletic Performance",
    category: "Athletic Performance",
    experience: "10 years",
    bio: "Olympic-level power and agility training focusing on explosive kinetic chain optimization.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=800&fit=crop&crop=faces",
  },
  {
    id: "3",
    name: "Vikram Reddy",
    role: "Rehab Specialist",
    specialization: "Biomechanics & Mobility",
    category: "Rehabilitation",
    experience: "8 years",
    bio: "Corrective exercise and mobility flows designed to eliminate pain and restore functional range.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=800&fit=crop&crop=faces",
  },
  {
    id: "4",
    name: "Ananya Iyer",
    role: "Nutrition Lead",
    specialization: "Metabolic Conditioning",
    category: "Nutrition Optimization",
    experience: "9 years",
    bio: "Integrating high-intensity interval training with precision nutrition for rapid body recomposition.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=800&fit=crop&crop=faces",
  },
  {
    id: "5",
    name: "Rohit Kapoor",
    role: "Strength Coach",
    specialization: "Powerlifting & Strength",
    category: "Hypertrophy",
    experience: "14 years",
    bio: "Nationally ranked powerlifter specialized in progressive overload and periodization programming.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&h=800&fit=crop&crop=faces",
  },
  {
    id: "6",
    name: "Meera Nair",
    role: "Yoga Lead",
    specialization: "Yoga & Flexibility",
    category: "Rehabilitation",
    experience: "11 years",
    bio: "Fusion of traditional yoga and western sports science for optimal recovery and performance.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=800&fit=crop&crop=faces",
  },
  {
    id: "7",
    name: "Karthik Joshi",
    role: "Endurance Coach",
    specialization: "Cardio & Endurance",
    category: "Endurance",
    experience: "7 years",
    bio: "Marathon runner and triathlete specializing in VO2 max optimization and endurance programming.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=800&fit=crop&crop=faces",
  },
  {
    id: "8",
    name: "Deepika Patel",
    role: "HIIT Specialist",
    specialization: "HIIT & Functional",
    category: "Athletic Performance",
    experience: "6 years",
    bio: "High-intensity interval training expert building explosive power through functional movement patterns.",
    image: "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=600&h=800&fit=crop&crop=faces",
  },
];

export const trainerCategories = [
  "All Specialists",
  "Hypertrophy",
  "Athletic Performance",
  "Rehabilitation",
  "Nutrition Optimization",
  "Endurance",
];

// ========== CLASSES ==========
export interface ClassItem {
  id: string;
  name: string;
  trainer: string;
  trainerImage: string;
  time: string;
  spotsLeft: number;
  totalSpots: number;
  category: string;
  categoryColor: string;
  day: string;
  image: string;
}

export const classes: ClassItem[] = [
  {
    id: "1",
    name: "Iron Capacity",
    trainer: "Arjun Mehta",
    trainerImage: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=100&h=100&fit=crop&crop=faces",
    time: "06:00 — 07:15",
    spotsLeft: 8,
    totalSpots: 20,
    category: "METCON SUB",
    categoryColor: "bg-accent",
    day: "TUE",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop",
  },
  {
    id: "2",
    name: "Hypertrophy Lab",
    trainer: "Rohit Kapoor",
    trainerImage: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=100&h=100&fit=crop&crop=faces",
    time: "08:30 — 09:45",
    spotsLeft: 0,
    totalSpots: 15,
    category: "STRENGTH",
    categoryColor: "bg-green-600",
    day: "TUE",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=500&fit=crop",
  },
  {
    id: "3",
    name: "Kinetic Flow",
    trainer: "Meera Nair",
    trainerImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop&crop=faces",
    time: "12:00 — 13:00",
    spotsLeft: 14,
    totalSpots: 25,
    category: "RECOVERY",
    categoryColor: "bg-blue-600",
    day: "TUE",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&h=500&fit=crop",
  },
  {
    id: "4",
    name: "Olympic Engine",
    trainer: "Priya Sharma",
    trainerImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=100&h=100&fit=crop&crop=faces",
    time: "17:00 — 18:30",
    spotsLeft: 4,
    totalSpots: 12,
    category: "POWER",
    categoryColor: "bg-red-600",
    day: "TUE",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&h=500&fit=crop",
  },
  {
    id: "5",
    name: "Afterburn HIIT",
    trainer: "Deepika Patel",
    trainerImage: "https://images.unsplash.com/photo-1550345332-09e3ac987658?w=100&h=100&fit=crop&crop=faces",
    time: "19:00 — 20:00",
    spotsLeft: 10,
    totalSpots: 20,
    category: "ENDURANCE",
    categoryColor: "bg-orange-600",
    day: "TUE",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800&h=500&fit=crop",
  },
  {
    id: "6",
    name: "Power Surge",
    trainer: "Karthik Joshi",
    trainerImage: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=100&h=100&fit=crop&crop=faces",
    time: "07:00 — 08:00",
    spotsLeft: 6,
    totalSpots: 18,
    category: "STRENGTH",
    categoryColor: "bg-green-600",
    day: "MON",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&h=500&fit=crop",
  },
  {
    id: "7",
    name: "Flexibility Reset",
    trainer: "Vikram Reddy",
    trainerImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100&h=100&fit=crop&crop=faces",
    time: "10:00 — 11:00",
    spotsLeft: 15,
    totalSpots: 20,
    category: "RECOVERY",
    categoryColor: "bg-blue-600",
    day: "WED",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&h=500&fit=crop",
  },
];

export const classCategories = [
  "All Sessions",
  "High Intensity",
  "Strength & Power",
  "Metabolic Burn",
  "Recovery Tech",
  "Precision Yoga",
];

export const weekDays = [
  { short: "MON", date: 12 },
  { short: "TUE", date: 13 },
  { short: "WED", date: 14 },
  { short: "THU", date: 15 },
  { short: "FRI", date: 16 },
  { short: "SAT", date: 17 },
  { short: "SUN", date: 18 },
];

// ========== MEMBERSHIP ==========
export interface Plan {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const plans: Plan[] = [
  {
    id: "essential",
    name: "Essential",
    tagline: "The foundation of strength.",
    monthlyPrice: 2999,
    annualPrice: 29990,
    features: [
      "Full Gym Floor Access",
      "Locker & Shower Access",
      "Priority Class Booking",
      "Personal Coaching",
    ],
    highlighted: false,
    cta: "START TRIAL",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Advanced metrics & community.",
    monthlyPrice: 4999,
    annualPrice: 49990,
    features: [
      "Everything in Essential",
      "Unlimited Classes",
      "Biometric Monitoring",
      "Priority Class Booking",
    ],
    highlighted: true,
    cta: "CHOOSE PRO",
  },
  {
    id: "elite",
    name: "Elite",
    tagline: "The ultimate performance package.",
    monthlyPrice: 7999,
    annualPrice: 79990,
    features: [
      "Everything in Pro",
      "Dedicated Private Locker",
      "2x Monthly Personal Coaching",
      "Guest Passes (5/Month)",
    ],
    highlighted: false,
    cta: "GO ELITE",
  },
];

export interface FeatureComparison {
  feature: string;
  essential: string;
  pro: string;
  elite: string;
}

export const featureComparison: FeatureComparison[] = [
  { feature: "24/7 Gym Floor Access", essential: "✓", pro: "✓", elite: "✓" },
  { feature: "Signature Training Classes", essential: "Limited", pro: "Unlimited", elite: "Unlimited" },
  { feature: "Advanced Biometric Analysis", essential: "✗", pro: "✓", elite: "✓" },
  { feature: "Private Recovery Suite Access", essential: "✗", pro: "Add-on Only", elite: "Unlimited" },
  { feature: "Personal Performance Coach", essential: "✗", pro: "✗", elite: "2 Sessions/Mo" },
  { feature: "Priority Booking (6-Day Window)", essential: "✗", pro: "✓", elite: "✓" },
  { feature: "Nutrition Consultations", essential: "✗", pro: "✗", elite: "✓" },
];

// ========== TESTIMONIALS ==========
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Aditya Verma",
    role: "Software Engineer",
    quote: "IRONEDGE changed my entire approach to training. It's not just the equipment or the vibe — it's the data and the discipline.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: "2",
    name: "Sneha Kulkarni",
    role: "Marketing Director",
    quote: "The trainers here don't just push reps. They build programs around your biomechanics. It's science, not ego.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: "3",
    name: "Rajesh Gupta",
    role: "Entrepreneur",
    quote: "From the private suites to the recovery tech — this is the future of fitness. Worth every rupee.",
    avatar: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    id: "4",
    name: "Kavitha Menon",
    role: "Athlete",
    quote: "I've trained at gyms across India. Nothing compares to the kinetic approach at IRONEDGE. Results speak louder.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

// ========== HERO / FEATURE IMAGES ==========
export const heroImages = {
  home: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop",
  trainers: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&h=600&fit=crop",
  classes: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1920&h=600&fit=crop",
  membership: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&h=600&fit=crop",
  login: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=960&h=1080&fit=crop",
  privateSuites: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=600&fit=crop",
  ctaBanner: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=1920&h=600&fit=crop",
  corporate: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&h=450&fit=crop",
  dayPass: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=450&fit=crop",
};

export const featureImages = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1596357395217-80de13130e92?w=400&h=300&fit=crop",
];

// ========== DASHBOARD ==========
export interface Booking {
  id: string;
  className: string;
  trainer: string;
  date: string;
  time: string;
  status: "confirmed" | "waitlist" | "completed" | "cancelled";
}

export const userBookings: Booking[] = [
  { id: "1", className: "Iron Capacity", trainer: "Arjun Mehta", date: "2024-09-14", time: "06:00 — 07:15", status: "confirmed" },
  { id: "2", className: "Kinetic Flow", trainer: "Meera Nair", date: "2024-09-15", time: "12:00 — 13:00", status: "confirmed" },
  { id: "3", className: "Hypertrophy Lab", trainer: "Rohit Kapoor", date: "2024-09-16", time: "08:30 — 09:45", status: "waitlist" },
  { id: "4", className: "Olympic Engine", trainer: "Priya Sharma", date: "2024-09-12", time: "17:00 — 18:30", status: "completed" },
  { id: "5", className: "Afterburn HIIT", trainer: "Deepika Patel", date: "2024-09-10", time: "19:00 — 20:00", status: "completed" },
];

export const userProfile = {
  name: "Ravi Kumar",
  email: "ravi.kumar@email.com",
  plan: "Pro",
  memberSince: "March 2024",
  renewalDate: "October 15, 2024",
  sessionsThisMonth: 14,
  streak: 8,
};

// ========== ADMIN ==========
export interface AdminBooking {
  id: string;
  member: string;
  className: string;
  date: string;
  time: string;
  status: "confirmed" | "checked-in" | "no-show" | "cancelled";
}

export const adminBookings: AdminBooking[] = [
  { id: "B001", member: "Ravi Kumar", className: "Iron Capacity", date: "2024-09-13", time: "06:00", status: "confirmed" },
  { id: "B002", member: "Sneha Kulkarni", className: "Kinetic Flow", date: "2024-09-13", time: "12:00", status: "checked-in" },
  { id: "B003", member: "Aditya Verma", className: "Hypertrophy Lab", date: "2024-09-13", time: "08:30", status: "confirmed" },
  { id: "B004", member: "Kavitha Menon", className: "Olympic Engine", date: "2024-09-13", time: "17:00", status: "no-show" },
  { id: "B005", member: "Rajesh Gupta", className: "Afterburn HIIT", date: "2024-09-13", time: "19:00", status: "cancelled" },
  { id: "B006", member: "Priya Desai", className: "Iron Capacity", date: "2024-09-14", time: "06:00", status: "confirmed" },
  { id: "B007", member: "Amit Shah", className: "Kinetic Flow", date: "2024-09-14", time: "12:00", status: "confirmed" },
  { id: "B008", member: "Neha Jain", className: "Power Surge", date: "2024-09-14", time: "07:00", status: "checked-in" },
];

export const revenueData = [
  { month: "Apr", revenue: 485000 },
  { month: "May", revenue: 520000 },
  { month: "Jun", revenue: 498000 },
  { month: "Jul", revenue: 610000 },
  { month: "Aug", revenue: 580000 },
  { month: "Sep", revenue: 645000 },
];

export interface Transaction {
  id: string;
  member: string;
  plan: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "refunded";
}

export const transactions: Transaction[] = [
  { id: "TXN001", member: "Ravi Kumar", plan: "Pro Monthly", amount: 4999, date: "2024-09-01", status: "completed" },
  { id: "TXN002", member: "Sneha Kulkarni", plan: "Elite Monthly", amount: 7999, date: "2024-09-01", status: "completed" },
  { id: "TXN003", member: "Aditya Verma", plan: "Essential Monthly", amount: 2999, date: "2024-09-02", status: "completed" },
  { id: "TXN004", member: "Kavitha Menon", plan: "Pro Annual", amount: 49990, date: "2024-09-03", status: "completed" },
  { id: "TXN005", member: "Rajesh Gupta", plan: "Elite Monthly", amount: 7999, date: "2024-09-05", status: "pending" },
  { id: "TXN006", member: "Priya Desai", plan: "Essential Monthly", amount: 2999, date: "2024-09-05", status: "refunded" },
];

// ========== FEATURES ==========
export interface Feature {
  title: string;
  description: string;
  icon: string;
  image: string;
}

export const features: Feature[] = [
  {
    title: "Kinetic Lab Stations",
    description: "Biomechanically engineered training zones with real-time force plate analytics and movement tracking.",
    icon: "dumbbell",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
  },
  {
    title: "24/7 Elite Access",
    description: "No queues, no peak hours. Your performance doesn't clock out, neither do we.",
    icon: "clock",
    image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=400&h=300&fit=crop",
  },
  {
    title: "Recovery Suite",
    description: "Cryotherapy, infrared saunas, and compression therapy — built into your membership.",
    icon: "heart",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=300&fit=crop",
  },
  {
    title: "IronEdge App",
    description: "Track metrics, book sessions, and analyze progress. All from one premium dashboard.",
    icon: "smartphone",
    image: "https://images.unsplash.com/photo-1596357395217-80de13130e92?w=400&h=300&fit=crop",
  },
];
