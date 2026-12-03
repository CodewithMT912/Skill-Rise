
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import "@/styles/components/LoginPage.css";

import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        console.error("LOGIN ERROR:", error.message);
        alert(error.message);
        return;
      }

      if (data.user) {
        console.log("LOGIN SUCCESS:", data.user.email);

        // Check whether Supabase saved the session
        const { data: sessionData, error: sessionError } =
          await supabase.auth.getSession();

        console.log("SAVED SESSION:", sessionData.session);
        console.log("SESSION ERROR:", sessionError);

        if (!sessionData.session) {
          alert(
            "Login succeeded, but the session was not saved. Please check the browser console."
          );
          return;
        }

        const fullName =
          data.user.user_metadata?.full_name || "Student";

        alert(`Welcome back, ${fullName}!`);

        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error("UNEXPECTED LOGIN ERROR:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-background-shape login-shape-one" />
      <div className="login-background-shape login-shape-two" />

      <section className="login-container">
        <div className="login-card">
          <Link href="/" className="login-brand">
            <span className="login-brand-icon">
              <GraduationCap size={25} />
            </span>

            <span>
              Skill<span>Rise</span>
            </span>
          </Link>

          <div className="login-heading">
            <span className="login-eyebrow">WELCOME BACK</span>
            <h1>Welcome Back!</h1>
            <p>Continue your learning journey with SkillRise.</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="login-field">
              <label htmlFor="login-email">Email Address</label>

              <div className="login-input-wrapper">
                <Mail size={19} />

                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="login-password">Password</label>

              <div className="login-input-wrapper">
                <Lock size={19} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to Your Account"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <p className="login-register-text">
            Don't have an account?{" "}
            <Link href="/register">Create an account</Link>
          </p>

          <div className="login-bottom-note">
            <Lock size={15} />
            Your learning journey is protected.
          </div>
        </div>
      </section>
    </main>
  );
}
