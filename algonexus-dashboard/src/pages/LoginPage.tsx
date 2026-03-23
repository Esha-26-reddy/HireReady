import React, { useState, useEffect } from "react";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();

  // ✅ FIX: Redirect ONLY when user logs in (not during register)
  useEffect(() => {
    if (user && !isRegister) {
      navigate("/");
    }
  }, [user, isRegister]);

  // 🔐 Google Login
  const handleGoogle = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/");
    } catch (err: any) {
      if (err.code !== "auth/popup-closed-by-user") {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // 🔐 Email Login / Register
  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (isRegister) {
        // ✅ Register user
        await createUserWithEmailAndPassword(auth, email, password);

        // ❌ Prevent auto login → force logout
        await signOut(auth);

        // ✅ Reset UI
        setEmail("");
        setPassword("");
        setIsRegister(false);

        setSuccess("✅ Account created successfully! Please login now.");
        return;
      }

      // ✅ Login
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already registered. Please login instead.");
      } else if (err.code === "auth/weak-password") {
        setError("Password should be at least 6 characters.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center px-4 pt-16">
      <div className="w-full max-w-md my-8">
        <div
          className="w-full rounded-2xl shadow-2xl p-8"
          style={{
            background: "#13151f",
            border: "1px solid rgba(139,92,246,0.3)",
            boxShadow: "0 0 40px rgba(139,92,246,0.08)",
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-xl font-bold text-white">
              {isRegister ? "Create your account" : "Welcome back!"}
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              {isRegister
                ? "Join and start your prep journey"
                : "Login to continue your prep journey"}
            </p>
          </div>

          {/* Google */}
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 disabled:opacity-50 text-gray-800 font-semibold py-3 px-4 rounded-xl transition mb-6"
          >
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-700" />
            <span className="text-gray-500 text-sm">or</span>
            <div className="flex-1 h-px bg-gray-700" />
          </div>

          {/* Form */}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Email"
              className="w-full p-3 rounded bg-gray-800 text-white"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Password"
              className="w-full p-3 rounded bg-gray-800 text-white"
            />

            {/* Success */}
            {success && (
              <div className="text-green-400 text-sm">{success}</div>
            )}

            {/* Error */}
            {error && <div className="text-red-400 text-sm">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 text-white py-3 rounded"
            >
              {loading
                ? "Please wait..."
                : isRegister
                ? "Register"
                : "Login"}
            </button>
          </form>

          {/* Toggle */}
          <p className="text-center text-gray-500 text-sm mt-6">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
                setSuccess("");
              }}
              className="text-purple-400"
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;