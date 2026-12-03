
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";


import "../../styles/components/Footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
];

const learningLinks = [
  { label: "Programming", href: "/categories/programming" },
  { label: "Web Development", href: "/categories/web-development" },
  { label: "Artificial Intelligence", href: "/categories/artificial-intelligence" },
  { label: "UI/UX Design", href: "/categories/ui-ux-design" },
];

const accountLinks = [
  { label: "Login", href: "/login" },
  { label: "Create Account", href: "/register" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <span className="footer-logo-icon">S</span>
              <span>
                Skill<span>Rise</span>
              </span>
            </Link>

            <p className="footer-description">
              Discover your potential, learn valuable skills and
              build a better future. Your learning journey starts
              with SkillRise.
            </p>

            <div className="footer-location">
              <MapPin size={16} />
              <span>Learn from anywhere, anytime.</span>
            </div>

            <a
              href="mailto:hello@skillrise.com"
              className="footer-email"
            >
              <Mail size={16} />
              hello@skillrise.com
            </a>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            {quickLinks.map((link) => (
              <Link href={link.href} key={link.label}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-column">
            <h3>Explore Skills</h3>
            {learningLinks.map((link) => (
              <Link href={link.href} key={link.label}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer-column">
            <h3>Your Account</h3>
            {accountLinks.map((link) => (
              <Link href={link.href} key={link.label}>
                {link.label}
              </Link>
            ))}

            <div className="footer-join">
              <span>Ready to grow?</span>
              <Link href="/register">
                Join SkillRise <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-newsletter">
          <div>
            <span className="footer-newsletter-label">
              KEEP GROWING
            </span>
            <h3>Every new skill opens a new door.</h3>
            <p>Start learning and take your next step forward.</p>
          </div>

          <Link href="/courses" className="footer-explore">
            Explore Courses <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} SkillRise. All rights reserved.
          </p>

         <div className="footer-socials">
  <Link href="#" aria-label="Instagram" className="footer-social-link">
    <span className="footer-social-text">ig</span>
  </Link>

  <Link href="#" aria-label="Facebook" className="footer-social-link">
    <span className="footer-social-text">f</span>
  </Link>

  <Link href="#" aria-label="LinkedIn" className="footer-social-link">
    <span className="footer-social-text">in</span>
  </Link>

  <Link href="#" aria-label="YouTube" className="footer-social-link">
    <span className="footer-social-text">▶</span>
  </Link>
</div>

          <span className="footer-tagline">
            Made for learners. Built for growth.
          </span>
        </div>
      </div>
    </footer>
  );
}
