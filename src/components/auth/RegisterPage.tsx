
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";
import "@/styles/components/RegisterPage.css";

import { createClient } from "@/lib/supabase";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  
const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match. Please try again.");
    return;
  }

  if (password.length < 8) {
    alert("Password must contain at least 8 characters.");
    return;
  }

  const supabase = createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName.trim(),
      },
    },
  });

  if (error) {
    alert(error.message);
    return;
  }

  if (data.user) {
    alert(
      data.session
        ? `Welcome to SkillRise, ${fullName}! Your account has been created.`
        : "Account created! Please check your email to confirm your account before logging in."
    );
  }
};


  return (
    <main className="register-page">
      <div className="register-background-shape register-shape-one" />
      <div className="register-background-shape register-shape-two" />

      <section className="register-container">
        <div className="register-card">
          <Link href="/" className="register-brand">
            <span className="register-brand-icon">
              <GraduationCap size={25} />
            </span>
            <span>Skill<span>Rise</span></span>
          </Link>

          <div className="register-heading">
            <span className="register-eyebrow">START YOUR JOURNEY</span>
            <h1>Create Account</h1>
            <p>Join SkillRise and start learning new skills for free.</p>
          </div>

          <form onSubmit={handleRegister} className="register-form">
            <div className="register-field">
              <label htmlFor="register-name">Full Name</label>
              <div className="register-input-wrapper">
                <User size={19} />
                <input
                  id="register-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-email">Email Address</label>
              <div className="register-input-wrapper">
                <Mail size={19} />
                <input
                  id="register-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-password">Password</label>
              <div className="register-input-wrapper">
                <Lock size={19} />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="register-field">
              <label htmlFor="register-confirm-password">Confirm Password</label>
              <div className="register-input-wrapper">
                <Lock size={19} />
                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <div className="register-security-note">
              <CheckCircle2 size={17} />
              <span>Your account will be protected securely.</span>
            </div>

            <button type="submit" className="register-submit">
              Create My Account
              <ArrowRight size={19} />
            </button>
          </form>

          <p className="register-login-text">
            Already have an account?{" "}
            <Link href="/login">Login here</Link>
          </p>

          <div className="register-bottom-note">
            <Lock size={15} />
            Free learning. Endless possibilities.
          </div>
        </div>
      </section>
    </main>
  );
}
