const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

async function loadEnv() {
  // Try process.env first
  if (process.env.MONGODB_URI) return;
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, "utf8");
  raw.split(/\r?\n/).forEach((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (!m) return;
    const key = m[1];
    let val = m[2] || "";
    // remove surrounding quotes
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    process.env[key] = val;
  });
}

async function run() {
  await loadEnv();
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI not set in environment or .env");
    process.exit(1);
  }

  await mongoose
    .connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .catch((e) => {
      console.error("Mongo connect error", e);
      process.exit(1);
    });

  const coll = mongoose.connection.collection("registrations");

  const now = new Date();
  const samples = [
    {
      email: "alice@example.com",
      fullName: "Alice Ahmad",
      education: "Bachelor's",
      profession: "Engineer",
      purpose: "Interested in sourcing & admissions",
      interest_admission: true,
      interest_sourcing: true,
      fileName: "sample1.png",
      fileType: "image/png",
      fileUrl: "https://via.placeholder.com/600x400.png?text=Sample+1",
      createdAt: now,
      updatedAt: now,
    },
    {
      email: "bilal@example.com",
      fullName: "Bilal Khan",
      education: "Master's",
      profession: "Student",
      purpose: "Looking for admission help",
      interest_admission: true,
      interest_sourcing: false,
      fileName: "sample2.png",
      fileType: "image/png",
      fileUrl: "https://via.placeholder.com/600x400.png?text=Sample+2",
      createdAt: now,
      updatedAt: now,
    },
    {
      email: "fatima@example.com",
      fullName: "Fatima Noor",
      education: "PhD",
      profession: "Researcher",
      purpose: "Sourcing and logistics enquiries",
      interest_admission: false,
      interest_sourcing: true,
      fileName: "sample3.png",
      fileType: "image/png",
      fileUrl: "https://via.placeholder.com/600x400.png?text=Sample+3",
      createdAt: now,
      updatedAt: now,
    },
  ];

  const result = await coll.insertMany(samples);
  console.log(
    "Inserted documents:",
    result.insertedCount || Object.keys(result.insertedIds).length,
  );
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
