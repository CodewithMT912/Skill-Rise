
"use client";

import { Bell, Search, UserCircle } from "lucide-react";
import "../../styles/admin/AdminHeader.css";

export default function AdminHeader() {
  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Manage your SkillRise learning platform</p>
        </div>
      </div>

      <div className="admin-header-right">
        <div className="admin-search">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        <button className="admin-notification" aria-label="Notifications">
          <Bell size={20} />
          <span></span>
        </button>

        <div className="admin-profile">
          <div className="admin-profile-avatar">
            <UserCircle size={25} />
          </div>

          <div>
            <strong>Administrator</strong>
            <small>Super Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}
