require("dotenv").config();
const mongoose = require("mongoose");
const Dentist = require("./models/Dentist");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/dentist_appointments";

const dentists = [
  {
    name: "Dr. Priya Sharma",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    qualification: "BDS, MDS (Orthodontics)",
    specialization: "Orthodontics",
    yearsOfExperience: 12,
    clinicName: "SmilePerfect Dental Clinic",
    address: "Plot 45, Road No 3, Jubilee Hills",
    location: "Hyderabad",
    rating: 4.9,
    consultationFee: 700,
    availableDays: ["Monday", "Tuesday", "Wednesday", "Friday"],
  },
  {
    name: "Dr. Rajesh Kumar",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    qualification: "BDS, MDS (Periodontics)",
    specialization: "Periodontics",
    yearsOfExperience: 8,
    clinicName: "OralCare Plus",
    address: "12-2-823, Mehdipatnam",
    location: "Hyderabad",
    rating: 4.7,
    consultationFee: 600,
    availableDays: ["Monday", "Wednesday", "Thursday", "Saturday"],
  },
  {
    name: "Dr. Sneha Reddy",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    qualification: "BDS, MDS (Endodontics)",
    specialization: "Root Canal Specialist",
    yearsOfExperience: 15,
    clinicName: "Reddy Dental Studio",
    address: "6-3-1090, Raj Bhavan Road, Somajiguda",
    location: "Hyderabad",
    rating: 4.8,
    consultationFee: 800,
    availableDays: ["Tuesday", "Thursday", "Friday", "Saturday"],
  },
  {
    name: "Dr. Amit Patel",
    photo: "https://randomuser.me/api/portraits/men/55.jpg",
    qualification: "BDS, FAGE",
    specialization: "Cosmetic Dentistry",
    yearsOfExperience: 6,
    clinicName: "Bright Smile Dental",
    address: "4th Floor, Cyber Towers, Hitech City",
    location: "Hyderabad",
    rating: 4.6,
    consultationFee: 900,
    availableDays: ["Monday", "Tuesday", "Thursday", "Saturday"],
  },
  {
    name: "Dr. Lakshmi Rao",
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
    qualification: "BDS, MDS (Pedodontics)",
    specialization: "Pediatric Dentistry",
    yearsOfExperience: 10,
    clinicName: "Kids Dental World",
    address: "8-2-293, Road No 14, Banjara Hills",
    location: "Hyderabad",
    rating: 5.0,
    consultationFee: 650,
    availableDays: ["Monday", "Wednesday", "Friday", "Saturday"],
  },
  {
    name: "Dr. Vikram Singh",
    photo: "https://randomuser.me/api/portraits/men/78.jpg",
    qualification: "BDS, MDS (Oral Surgery)",
    specialization: "Oral & Maxillofacial Surgery",
    yearsOfExperience: 18,
    clinicName: "SurgeDent Clinic",
    address: "Plot 22, Kukatpally Housing Board",
    location: "Hyderabad",
    rating: 4.9,
    consultationFee: 1200,
    availableDays: ["Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  {
    name: "Dr. Meera Nair",
    photo: "https://randomuser.me/api/portraits/women/25.jpg",
    qualification: "BDS, MDS (Prosthodontics)",
    specialization: "Dentures & Implants",
    yearsOfExperience: 9,
    clinicName: "DentaFix Centre",
    address: "3-6-349, Basheer Bagh",
    location: "Hyderabad",
    rating: 4.7,
    consultationFee: 750,
    availableDays: ["Monday", "Thursday", "Friday", "Saturday"],
  },
  {
    name: "Dr. Arjun Mehta",
    photo: "https://randomuser.me/api/portraits/men/14.jpg",
    qualification: "BDS",
    specialization: "General Dentistry",
    yearsOfExperience: 4,
    clinicName: "QuickCare Dental",
    address: "5th Block, Koramangala",
    location: "Bangalore",
    rating: 4.5,
    consultationFee: 500,
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅  MongoDB connected");

    await Dentist.deleteMany({});
    console.log("🗑️   Cleared existing dentists");

    const created = await Dentist.insertMany(dentists);
    console.log(`🌱  Seeded ${created.length} dentists`);

    await mongoose.disconnect();
    console.log("✅  Done! Database seeded successfully.");
  } catch (err) {
    console.error("❌  Seed error:", err.message);
    process.exit(1);
  }
}

seed();
