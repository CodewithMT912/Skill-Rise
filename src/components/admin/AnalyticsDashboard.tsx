
"use client";

import "../../styles/admin/AnalyticsDashboard.css";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import {
  Users,
  Eye,
  Clock,
  Activity,
  RefreshCw,
} from "lucide-react";

type AnalyticsEvent = {
  session_id: string;
  page_path: string;
  event_type: "page_view" | "heartbeat" | "session_end";
  duration_seconds: number;
  visited_at: string;
};

export default function AnalyticsDashboard() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState(7);
  const [error, setError] = useState("");
  const [currentTime, setCurrentTime] = useState<number | null>(null);

  // Load real analytics data from Supabase
  async function loadAnalytics() {
    console.log("1. Analytics function started");

    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      // STEP 1: Check logged-in user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      console.log("2. Auth result:", { user, authError });

      if (authError || !user) {
        throw new Error("Admin login not detected.");
      }

      // STEP 2: Verify admin role
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      console.log("3. Profile result:", {
        profile,
        profileError,
      });

      if (profileError || !profile) {
        throw new Error(
          profileError?.message || "Admin profile not found."
        );
      }

      if (!["admin", "super_admin"].includes(profile.role)) {
        throw new Error(
          "Your account does not have admin permissions."
        );
      }

      // STEP 3: Fetch analytics records
      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() - range);

      const { data, error: queryError } = await supabase
        .from("website_analytics")
        .select(
          "session_id, page_path, event_type, duration_seconds, visited_at"
        )
        .gte("visited_at", fromDate.toISOString())
        .order("visited_at", { ascending: false });

      console.log("4. Analytics database result:", {
        records: data,
        error: queryError,
        totalRecords: data?.length,
      });

      if (queryError) {
        throw new Error(queryError.message);
      }

      setEvents(data || []);
    } catch (err) {
      console.error("ANALYTICS ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unknown analytics error."
      );

      setEvents([]);
    } finally {
      setLoading(false);
    }
  }

  // Load analytics when the page opens or date range changes
  useEffect(() => {
    void loadAnalytics();
  }, [range]);

  // Update current time for active visitor calculations
  useEffect(() => {
    setCurrentTime(Date.now());

    const timer = window.setInterval(() => {
      setCurrentTime(Date.now());
    }, 15000);

    return () => window.clearInterval(timer);
  }, []);

  // Calculate page views
  const pageViews = events.filter(
    (event) => event.event_type === "page_view"
  );

  // Calculate unique browser sessions
  const uniqueVisitors = new Set(
    pageViews.map((event) => event.session_id)
  ).size;

  // Total page views
  const totalViews = pageViews.length;

  // Calculate recorded active time
  const totalSeconds = events
    .filter(
      (event) =>
        event.event_type === "heartbeat" ||
        event.event_type === "session_end"
    )
    .reduce(
      (sum, event) => sum + event.duration_seconds,
      0
    );

  const averageSeconds = uniqueVisitors
    ? Math.round(totalSeconds / uniqueVisitors)
    : 0;

  // Approximate active visitors based on recent events
  const activeCutoff = currentTime
    ? currentTime - 60000
    : 0;

  const activeVisitors = new Set(
    events
      .filter(
        (event) =>
          currentTime !== null &&
          new Date(event.visited_at).getTime() >= activeCutoff
      )
      .map((event) => event.session_id)
  ).size;

  // Calculate most visited pages
  const pageCounts = pageViews.reduce<Record<string, number>>(
    (counts, event) => {
      counts[event.page_path] =
        (counts[event.page_path] || 0) + 1;

      return counts;
    },
    {}
  );

  const topPages = Object.entries(pageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Format time
  function formatDuration(seconds: number) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}m ${remainingSeconds}s`;
  }

  return (
    <section className="analytics-dashboard">

      <div className="analytics-heading">
        <div>
          <h1>Website Analytics</h1>
          <p>
            Understand how visitors use SkillRise.
          </p>
        </div>

        <div className="analytics-controls">
          <select
            value={range}
            onChange={(event) =>
              setRange(Number(event.target.value))
            }
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>

          <button
            onClick={() => void loadAnalytics()}
            disabled={loading}
          >
            <RefreshCw size={16} />
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
      </div>

      {error && (
        <p className="analytics-error">
          {error}
        </p>
      )}

      <div className="analytics-stats">

        <div className="analytics-card">
          <Users />
          <span>Total Visitors</span>
          <strong>
            {loading ? "..." : uniqueVisitors}
          </strong>
        </div>

        <div className="analytics-card">
          <Eye />
          <span>Page Views</span>
          <strong>
            {loading ? "..." : totalViews}
          </strong>
        </div>

        <div className="analytics-card">
          <Clock />
          <span>Average Time</span>
          <strong>
            {loading
              ? "..."
              : formatDuration(averageSeconds)}
          </strong>
        </div>

        <div className="analytics-card">
          <Activity />
          <span>Active Visitors</span>
          <strong>
            {loading ? "..." : activeVisitors}
          </strong>
        </div>

      </div>

      <div className="analytics-panel">
        <h2>Most Visited Pages</h2>

        {loading ? (
          <p>Loading analytics...</p>
        ) : topPages.length === 0 ? (
          <p>No visitor data yet.</p>
        ) : (
          topPages.map(([page, count]) => (
            <div
              className="analytics-page-row"
              key={page}
            >
              <span>{page}</span>
              <strong>{count} views</strong>
            </div>
          ))
        )}
      </div>

    </section>
  );
}
