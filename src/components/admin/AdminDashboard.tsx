
"use client";

import {
  Users,
  BookOpen,
  Video,
  TrendingUp,
  Plus,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import Link from "next/link";
import "../../styles/admin/AdminDashboard.css";

const stats = [
  {
    title: "Total Students",
    value: "0",
    change: "Registered learners",
    icon: Users,
    color: "blue",
  },
  {
    title: "Total Courses",
    value: "0",
    change: "Published courses",
    icon: BookOpen,
    color: "green",
  },
  {
    title: "Total Videos",
    value: "0",
    change: "Learning lessons",
    icon: Video,
    color: "purple",
  },
  {
    title: "Platform Growth",
    value: "0%",
    change: "Analytics coming soon",
    icon: TrendingUp,
    color: "orange",
  },
];

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <div className="admin-welcome">
        <div>
          <span className="admin-welcome-tag">OVERVIEW</span>
          <h1>Welcome to SkillRise! 👋</h1>
          <p>
            Here's what's happening with your learning platform.
          </p>
        </div>

        <Link href="/admin/courses" className="admin-primary-btn">
          <Plus size={18} />
          Create Course
        </Link>
      </div>

      <div className="admin-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="admin-stat-card" key={stat.title}>
              <div className={`admin-stat-icon ${stat.color}`}>
                <Icon size={23} />
              </div>

              <div className="admin-stat-content">
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
                <span>{stat.change}</span>
              </div>

              <ArrowUpRight className="admin-stat-arrow" size={19} />
            </div>
          );
        })}
      </div>

      <div className="admin-dashboard-grid">
        <section className="admin-panel admin-activity-panel">
          <div className="admin-panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest platform updates</p>
            </div>
            <Clock size={20} />
          </div>

          <div className="admin-empty-state">
            <div className="admin-empty-icon">
              <BookOpen size={28} />
            </div>
            <h4>No activity yet</h4>
            <p>
              Your course and video activities will appear here.
            </p>
          </div>
        </section>

        <section className="admin-panel admin-quick-panel">
          <div className="admin-panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Manage your content</p>
            </div>
          </div>

          <Link href="/admin/courses" className="admin-quick-action">
            <span className="quick-action-icon blue">
              <BookOpen size={19} />
            </span>
            <span>
              <strong>Add New Course</strong>
              <small>Create a learning course</small>
            </span>
            <ArrowUpRight size={18} />
          </Link>

          <Link href="/admin/videos" className="admin-quick-action">
            <span className="quick-action-icon green">
              <Video size={19} />
            </span>
            <span>
              <strong>Add New Video</strong>
              <small>Upload or add a video link</small>
            </span>
            <ArrowUpRight size={18} />
          </Link>

          <Link href="/admin/students" className="admin-quick-action">
            <span className="quick-action-icon purple">
              <Users size={19} />
            </span>
            <span>
              <strong>View Students</strong>
              <small>Manage registered learners</small>
            </span>
            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </div>
  );
}
