import dotenv from "dotenv";

dotenv.config({
  path: ".env.local",
});

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI tidak ditemukan di .env.local");
}

async function seedAdmin() {
  try {
    console.log("🔄 Menghubungkan ke MongoDB Atlas...");

    await mongoose.connect(MONGODB_URI!);

    console.log("✅ MongoDB Atlas berhasil terhubung");

    const existingAdmin = await User.findOne({
      email: "admin@gmail.com",
    });

    if (existingAdmin) {
      console.log("⚠️ Admin sudah ada");
      console.log("Email :", existingAdmin.email);
      console.log("Role  :", existingAdmin.role);
      return;
    }

    const hashedPassword = await bcrypt.hash(
      "admin123",
      10
    );

    const admin = await User.create({
      name: "Administrator",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "ADMIN",
    });

    console.log("");
    console.log("=================================");
    console.log("✅ ADMIN BERHASIL DIBUAT");
    console.log("=================================");
    console.log("Nama     :", admin.name);
    console.log("Email    :", admin.email);
    console.log("Password : admin123");
    console.log("Role     :", admin.role);
    console.log("=================================");

  } catch (error) {
    console.error("❌ ERROR SEED ADMIN:");
    console.error(error);

  } finally {
    await mongoose.disconnect();
    console.log("🔌 MongoDB disconnected");
  }
}

seedAdmin();