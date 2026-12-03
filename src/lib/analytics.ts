
import { createClient } from "@/lib/supabase";

const SESSION_KEY = "skillrise_analytics_session";

function getSessionId() {
  let sessionId = sessionStorage.getItem(SESSION_KEY);

  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }

  return sessionId;
}

export async function trackPageView(pagePath: string) {
  if (typeof window === "undefined") return;

  try {
    const supabase = createClient();
    const sessionId = getSessionId();

    await supabase.from("website_analytics").insert({
      session_id: sessionId,
      page_path: pagePath,
      event_type: "page_view",
      duration_seconds: 0,
    });
  } catch (error) {
    console.error("Analytics tracking error:", error);
  }
}

export async function trackHeartbeat(
  pagePath: string,
  durationSeconds: number
) {
  if (typeof window === "undefined") return;

  try {
    const supabase = createClient();

    await supabase.from("website_analytics").insert({
      session_id: getSessionId(),
      page_path: pagePath,
      event_type: "heartbeat",
      duration_seconds: durationSeconds,
    });
  } catch (error) {
    console.error("Analytics heartbeat error:", error);
  }
}
