
"use client";

import { useState } from "react";
import {
  Video,
  Upload,
  Save,
  Send,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import "../../styles/admin/AddVideo.css";

export default function AddVideo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [duration, setDuration] = useState("");
  const [lessonNumber, setLessonNumber] = useState("");
  const [status, setStatus] = useState("draft");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert(
      status === "published"
        ? "Video details are ready to publish. Database connection is coming next!"
        : "Video saved as a draft. Database connection is coming next!"
    );
  };

  return (
    <div className="add-video-page">
      <div className="add-video-heading">
        <div>
          <Link href="/admin" className="add-video-back">
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
          <h1>Add New Video</h1>
          <p>Add a new lesson to your SkillRise learning platform.</p>
        </div>

        <div className="add-video-heading-icon">
          <Video size={27} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="add-video-form">
        <div className="add-video-form-main">
          <section className="add-video-card">
            <div className="add-video-card-heading">
              <h2>Video Information</h2>
              <p>Enter the basic details of your lesson.</p>
            </div>

            <div className="add-video-field">
              <label>Video Title *</label>
              <input
                type="text"
                placeholder="e.g. Introduction to HTML"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="add-video-field">
              <label>Description *</label>
              <textarea
                placeholder="Write a short description about this lesson..."
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="add-video-two-columns">
              <div className="add-video-field">
                <label>Select Course *</label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  required
                >
                  <option value="">Choose a course</option>
                  <option value="web-development">Web Development</option>
                  <option value="frontend-development">Frontend Development</option>
                  <option value="graphic-design">Graphic Design</option>
                  <option value="programming">Programming</option>
                </select>
              </div>

              <div className="add-video-field">
                <label>Lesson Number *</label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 1"
                  value={lessonNumber}
                  onChange={(e) => setLessonNumber(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="add-video-two-columns">
              <div className="add-video-field">
                <label>Video Duration *</label>
                <input
                  type="text"
                  placeholder="e.g. 12:35"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                />
              </div>

              <div className="add-video-field">
                <label>Publishing Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="draft">Save as Draft</option>
                  <option value="published">Publish Video</option>
                </select>
              </div>
            </div>
          </section>

          <section className="add-video-card">
            <div className="add-video-card-heading">
              <h2>Video Source</h2>
              <p>Add the YouTube link for this lesson.</p>
            </div>

            <div className="add-video-field">
              <label>YouTube Video URL *</label>
              <input
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                required
              />
              <small>Paste the YouTube video link here.</small>
            </div>

            <div className="add-video-field">
              <label>Thumbnail Image URL</label>
              <input
                type="url"
                placeholder="https://example.com/thumbnail.jpg"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
              />
              <small>Optional: Add a URL for the lesson thumbnail.</small>
            </div>

            <div className="add-video-preview">
              <Upload size={25} />
              <h3>Video Preview</h3>
              <p>Your video preview will appear after adding the video.</p>
            </div>
          </section>
        </div>

        <aside className="add-video-sidebar">
          <div className="add-video-card">
            <h3>Publishing Guide</h3>
            <ul>
              <li>Add a clear lesson title.</li>
              <li>Select the correct course.</li>
              <li>Check your YouTube URL.</li>
              <li>Arrange lessons in the correct order.</li>
            </ul>
          </div>

          <div className="add-video-card add-video-tip">
            <h3>Learning Rule</h3>
            <p>
              Students must watch at least 90% of the video before
              taking its quiz.
            </p>
          </div>
        </aside>

        <div className="add-video-actions">
          <button
            type="button"
            className="add-video-cancel"
            onClick={() => window.history.back()}
          >
            Cancel
          </button>

          <button type="submit" className="add-video-submit">
            {status === "published" ? <Send size={17} /> : <Save size={17} />}
            {status === "published" ? "Publish Video" : "Save Draft"}
          </button>
        </div>
      </form>
    </div>
  );
}
