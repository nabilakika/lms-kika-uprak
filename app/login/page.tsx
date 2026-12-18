
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email wajib diisi.");
      return;
    }

    if (!password) {
      setError("Password wajib diisi.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await response.json()
        : { message: `Respons tidak valid (HTTP ${response.status}).` };

      if (!response.ok) {
        setError(data.message || `Login gagal (HTTP ${response.status}).`);
        return;
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      const redirectMap: Record<string, string> = {
        ADMIN: "/admin",
        SISWA: "/siswa",
        MURID: "/siswa",
        GURU: "/guru",
        KEPSEK: "/kepsek",
        WAKA_KURIKULUM: "/waka-kurikulum",
        WAKAKURI: "/waka-kurikulum",
      };

      const userRole = data.user?.role;
      router.push((userRole && redirectMap[userRole]) || "/");
      router.refresh();

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError(
        err instanceof Error && err.message
          ? `Terjadi kesalahan pada server: ${err.message}`
          : "Terjadi kesalahan pada server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-background">

        {/* HEADER */}
        <div className="login-header">
          <img src="/gambar/Logo.png" alt="Logo SMK" />
          <h1>E - Learning</h1>
        </div>

        {/* LOGIN CARD */}
        <div className="login-card">

          {/* ILUSTRASI */}
          <div className="login-image-container">
            <img
              src="/gambar/E-Learning.png"
              alt="E-Learning"
            />
          </div>

          <h2>Selamat Datang</h2>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="email">Email / Username</label>

              <div className="input-wrapper">
                <span className="input-icon">✉</span>

                <input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <div className="password-label">
                <label htmlFor="password">Password</label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    alert("Fitur lupa password segera tersedia.")
                  }
                >
                  Lupa Kata Sandi?
                </button>
              </div>

              <div className="input-wrapper">
                <span className="input-icon">🔒</span>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Tampilkan password"
                >
                  {showPassword ? "◉" : "◌"}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div className="login-error">{error}</div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Memproses..." : "Login"}
            </button>

          </form>
        </div>
      </div>

      {/* PENGATURAN CSS */}
      <style jsx>{`

        /* HEADER LOGO */
        .login-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .login-header img {
          width: 50px;
          height: 50px;
          object-fit: contain;
          display: block;
        }

        .login-header h1 {
          font-size: 24px;
          font-weight: 700;
          margin: 0;
        }

        /* ILUSTRASI LOGIN */
        .login-image-container {
          width: 100%;
          height: 160px;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          margin: 0 auto 20px;
        }

        .login-image-container img {
          width: 100%;
          max-width: 240px;
          height: 160px;
          object-fit: contain;
          object-position: center;
          display: block;
        }

        /* RESPONSIVE HP */
        @media (max-width: 480px) {
          .login-header {
            gap: 12px;
          }

          .login-header img {
            width: 50px;
            height: 50px;
          }

          .login-header h1 {
            font-size: 24px;
          }

          .login-image-container {
            height: 140px;
          }

          .login-image-container img {
            max-width: 210px;
            height: 140px;
          }
        }

      `}</style>
    </main>
  );
}
