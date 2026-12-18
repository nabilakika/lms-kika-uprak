import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

// Muat .env.local terlebih dahulu, lalu fallback ke .env
dotenv.config({ path: ".env.local" });
dotenv.config();

async function createAdmin() {
  const { connectDB } = await import("./lib/mongodb");
  const { default: User } = await import("./models/User");

  const name = process.env.ADMIN_NAME || "Administrator";
  const email = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase().trim();
  const plainPassword = process.env.ADMIN_PASSWORD || "admin123";

  try {
    console.log("⏳ Menghubungkan ke MongoDB...");
    await connectDB();

    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const adminUser = await User.findOneAndUpdate(
      { email },
      {
        $set: {
          name,
          email,
          password: hashedPassword,
          role: "ADMIN",
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    console.log("\n==========================================");
    console.log("✅ ADMIN BERHASIL DIBUAT / DIPERBARUI");
    console.log("==========================================");
    console.log({
      id: adminUser._id.toString(),
      name: adminUser.name,
      email: adminUser.email,
      role: adminUser.role,
      passwordLogin: plainPassword,
    });
    console.log("==========================================\n");
  } catch (error) {
    console.error("\n❌ GAGAL MEMBUAT ADMIN:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();
