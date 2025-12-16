import { useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function Dashboard() {
  const [partner, setPartner] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPartner = async () => {
      const snap = await getDoc(
        doc(db, "assignments", auth.currentUser.uid)
      );

      if (snap.exists()) {
        setPartner(snap.data().partner);
      }
      setLoading(false);
    };

    fetchPartner();
  }, []);

  const revealGift = () => {
    confetti({
      particleCount: 220,
      spread: 120,
      origin: { y: 0.6 }
    });
    setRevealed(true);
  };

  const logout = async () => {
    await signOut(auth);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Loading your Secret Santa 🎄
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1512389142860-9c449e58a543)"
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Snowfall layer */}
      <div className="snowfall" key="snow"></div>

      {/* Logout button */}
      <button
        onClick={logout}
        className="absolute top-4 right-4 z-50 bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-md hover:bg-red-600 transition"
      >
        Logout
      </button>

      {/* Card */}
      <div className="relative z-30 w-full max-w-sm">
        <div className="bg-black/55 backdrop-blur-xl rounded-3xl p-8 text-center text-white shadow-2xl space-y-6">

          {!revealed ? (
            <>
              <h1 className="text-2xl font-bold tracking-wide">
                🎄 Secret Santa
              </h1>

              <p className="text-sm opacity-80">
                Tap the gift to reveal
              </p>

              {/* Gift */}
              <motion.div
                onClick={revealGift}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                animate={{ rotate: [0, -6, 6, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-36 h-36 mx-auto bg-gradient-to-br from-red-500 to-red-700 rounded-3xl shadow-xl flex items-center justify-center cursor-pointer"
              >
                <span className="text-6xl">🎁</span>
              </motion.div>

              <p className="text-xs opacity-60">
                Don’t tell anyone 🤫
              </p>
            </>
          ) : (
            <>
              <p className="text-xs uppercase tracking-widest opacity-70">
                Your Secret Santa Partner
              </p>

              <motion.h2
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 120 }}
                className="text-4xl font-extrabold text-green-300 glow-text"
              >
                {partner}
              </motion.h2>

              <p className="text-xs opacity-60">
                Keep it secret 🎅
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
