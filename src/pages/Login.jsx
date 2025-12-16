import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { motion } from "framer-motion";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    setError("");
    try {
      await signInWithEmailAndPassword(
        auth,
        username,
        password
      );
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1543589077-47d81606c1bf)"
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Snowfall */}
      <div className="snowfall" key="snow"></div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-30 w-full max-w-sm"
      >
        <div className="bg-black/55 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl space-y-6 text-center">
          
          {/* Title */}
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="text-3xl font-extrabold tracking-wide"
          >
            🎄 Secret Santa
          </motion.h1>

          <p className="text-sm opacity-80">
            Login to reveal your surprise 🎁
          </p>

          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-red-400"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Error */}
          {error && (
            <p className="text-sm text-red-300">
              {error}
            </p>
          )}

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={login}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-green-600 font-bold shadow-lg"
          >
            🎁 Login
          </motion.button>

          <p className="text-xs opacity-60">
            Keep it secret 🤫
          </p>
        </div>
      </motion.div>
    </div>
  );
}
