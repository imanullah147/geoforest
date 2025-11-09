import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    console.log("Login form submitted"); // cek di console browser

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();
      console.log("Response:", data);

      if (res.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("isAdmin", "true");
        router.push("/admin/galery");
      } else {
        setError(data.message || "Email atau password salah!");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Terjadi kesalahan, coba lagi nanti.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Login Admin | AksaraForest</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-50">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-gray-100">
          {/* === HEADER === */}
          <div className="flex flex-col items-center mb-6">
            <Image
              src="/assets/logo.png"
              alt="AksaraForest Logo"
              width={200}
              height={80}
            />
            <p className="mt-10 text-gray-500 text-sm">
              Masuk ke dashboard AksaraForest
            </p>
          </div>

          {/* === FORM LOGIN === */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                placeholder="admin@aksaraforest.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            {/* === BUTTON LOGIN === */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded-lg text-white font-semibold tracking-wide transition-all duration-200 
                ${
                  loading
                    ? "bg-green-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 via-green-600 to-green-700 hover:opacity-90"
                }`}
            >
              {loading ? "Memproses..." : "Masuk Sekarang"}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-6">
            © {new Date().getFullYear()} AksaraForest
          </p>
        </div>
      </div>
    </>
  );
}
