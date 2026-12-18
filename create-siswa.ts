import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

dotenv.config({ path: ".env.local" });
dotenv.config();

async function createSiswa() {
  const { connectDB } = await import("./lib/mongodb");
  const { default: User } = await import("./models/User");

  const [, , argName, argEmail, argPassword] = process.argv;

  const name = argName || process.env.SISWA_NAME || "Cimol";
  const email = (argEmail || process.env.SISWA_EMAIL || "siswa@gmail.com")
    .toLowerCase()
    .trim();
  const plainPassword = argPassword || process.env.SISWA_PASSWORD || "siswa123";

  try {
    console.log("⏳ Menghubungkan ke MongoDB...");
    await connectDB();

    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    const siswaUser = await User.findOneAndUpdate(
      { email },
      {
        $set: {
          name,
          email,
          password: hashedPassword,
          role: "SISWA",
        },
      },
      {
        returnDocument: "after",
        upsert: true,
        runValidators: true,
      }
    );

    console.log("\n==========================================");
    console.log("✅ AKUN SISWA BERHASIL DIBUAT / DIPERBARUI");
    console.log("==========================================");
    console.table([
      {
        ID: siswaUser._id.toString(),
        Nama: siswaUser.name,
        Email: siswaUser.email,
        Role: siswaUser.role,
        Password_Login: plainPassword,
      },
    ]);
    console.log("==========================================\n");
  } catch (error: unknown) {
    console.error("\n❌ GAGAL MEMBUAT AKUN SISWA:");
    if (error && typeof error === "object" && "errors" in error) {
      console.error(
        "Detail field error:",
        (error as { errors: Record<string, { message: string }> }).errors
      );
    } else {
      console.error(error);
    }
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

createSiswa();