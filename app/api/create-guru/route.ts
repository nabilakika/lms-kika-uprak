import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function GET() {
  try {
    console.log("=== MULAI CREATE GURU ===");

    // Connect MongoDB
    await connectDB();

    console.log("MongoDB berhasil terhubung");

    const name = "Bu Kika";
    const email = "guru@gmail.com";
    const password = "guru123";
    const role = "GURU";

    // Cek user
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      console.log("User sudah ada:", existingUser.email);

      return NextResponse.json(
        {
          success: false,
          message: "Akun Guru sudah ada.",
        },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("Password berhasil di-hash");

    // Simpan ke MongoDB
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
    });

    console.log("USER BERHASIL DISIMPAN:", user);

    return NextResponse.json(
      {
        success: true,
        message: "Akun Guru berhasil dibuat.",
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("=== CREATE GURU ERROR ===");
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal membuat akun Guru.",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      { status: 500 }
    );
  }
}