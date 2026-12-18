import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    console.log("=================================");
    console.log("🔥 API LOGIN TERPANGGIL");
    console.log("EMAIL:", body?.email);
    console.log("PASSWORD ADA:", Boolean(body?.password));
    console.log("=================================");

    const email =
      typeof body?.email === "string" ? body.email.toLowerCase().trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email dan password wajib diisi.",
          debug: {
            emailAda: Boolean(email),
            passwordAda: Boolean(password),
          },
        },
        { status: 400 }
      );
    }

    await connectDB();
    console.log("✅ MongoDB terhubung");

    // Cari user berdasarkan email saja, lalu ambil role dari data user di DB
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User tidak ditemukan.",
        },
        { status: 401 }
      );
    }

    if (!user.password) {
      return NextResponse.json(
        {
          success: false,
          message: "Akun belum memiliki password yang valid.",
        },
        { status: 401 }
      );
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return NextResponse.json(
        {
          success: false,
          message: "Password salah.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Login berhasil",
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ LOGIN ERROR:", error);

    const isDev = process.env.NODE_ENV !== "production";
    const errorMessage =
      error instanceof Error ? error.message : "Kesalahan tidak diketahui";

    return NextResponse.json(
      {
        success: false,
        message: isDev
          ? `Terjadi kesalahan pada server: ${errorMessage}`
          : "Terjadi kesalahan pada server.",
      },
      { status: 500 }
    );
  }
}