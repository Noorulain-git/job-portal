import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase/config";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { FiBriefcase } from "react-icons/fi";

const PostJob = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", company: "", location: "", type: "Full Time", category: "Technology", salary: "", description: "", requirements: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async () => {
    if (!form.title || !form.company || !form.location || !form.salary || !form.description)
      return setError("Please fill in all required fields.");
    if (!user) return setError("You must be logged in to post a job.");
    setLoading(true);
    const requirementsArray = form.requirements.split("\n").map(r => r.trim()).filter(Boolean);
    const { error } = await supabase.from("jobs").insert({ ...form, requirements: requirementsArray, posted_by: user.id });
    if (error) setError("Failed to post job. Please try again.");
    else navigate("/");
    setLoading(false);
  };

  return (
    <>
      <style>{`
        .pj-page { background:#F8FAFC; min-height:100vh; font-family:Inter,sans-serif; }
        .pj-main { max-width:720px; margin:0 auto; padding:24px 16px; }
        .pj-heading { display:flex; align-items:center; gap:12px; margin-bottom:24px; }
        .pj-htitle { font-size:20px; font-weight:500; color:#1E293B; margin:0; }
        .pj-hsub { font-size:13px; color:#64748B; margin:0; }
        .pj-card { background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:24px; }
        .pj-group { margin-bottom:18px; }
        .pj-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
        .pj-label { display:block; font-size:13px; font-weight:500; color:#475569; margin-bottom:6px; }
        .pj-hint { font-size:12px; color:#94A3B8; margin:0 0 6px; }
        .pj-input { width:100%; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px; font-size:14px; color:#1E293B; background:#F8FAFC; outline:none; box-sizing:border-box; font-family:inherit; }
        .pj-textarea { width:100%; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px; font-size:14px; color:#1E293B; background:#F8FAFC; outline:none; resize:none; height:110px; box-sizing:border-box; font-family:inherit; }
        .pj-err { background:#FEF2F2; border:1px solid #FECACA; border-radius:8px; padding:10px 14px; color:#EF4444; font-size:13px; margin-bottom:16px; }
        .pj-btn { width:100%; background:#2563EB; color:#fff; border:none; border-radius:8px; padding:12px; font-size:14px; font-weight:500; cursor:pointer; font-family:inherit; }
        .pj-btn:disabled { background:#93C5FD; cursor:not-allowed; }
        @media(max-width:540px){ .pj-row { grid-template-columns:1fr; } }
      `}</style>

      <div className="pj-page">
        <Navbar />
        <div className="pj-main">
          <div className="pj-heading">
            <FiBriefcase size={22} color="#2563EB" />
            <div>
              <h1 className="pj-htitle">Post a New Job</h1>
              <p className="pj-hsub">Fill in the details to attract the right candidates</p>
            </div>
          </div>

          <div className="pj-card">
            <div className="pj-group">
              <label className="pj-label">Job Title *</label>
              <input className="pj-input" name="title" placeholder="e.g. Senior React Developer" value={form.title} onChange={handleChange} />
            </div>

            <div className="pj-row">
              <div className="pj-group">
                <label className="pj-label">Company Name *</label>
                <input className="pj-input" name="company" placeholder="Your company" value={form.company} onChange={handleChange} />
              </div>
              <div className="pj-group">
                <label className="pj-label">Location *</label>
                <input className="pj-input" name="location" placeholder="e.g. Lahore / Remote" value={form.location} onChange={handleChange} />
              </div>
            </div>

            <div className="pj-row">
              <div className="pj-group">
                <label className="pj-label">Job Type</label>
                <select className="pj-input" name="type" value={form.type} onChange={handleChange}>
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Internship</option>
                  <option>Freelance</option>
                  <option>Remote</option>
                </select>
              </div>
              <div className="pj-group">
                <label className="pj-label">Category</label>
                <select className="pj-input" name="category" value={form.category} onChange={handleChange}>
                  <option>Technology</option>
                  <option>Design</option>
                  <option>Marketing</option>
                  <option>Finance</option>
                  <option>HR</option>
                  <option>Sales</option>
                </select>
              </div>
            </div>

            <div className="pj-group">
              <label className="pj-label">Salary *</label>
              <input className="pj-input" name="salary" placeholder="e.g. Rs. 80k – 120k/mo" value={form.salary} onChange={handleChange} />
            </div>

            <div className="pj-group">
              <label className="pj-label">Job Description *</label>
              <textarea className="pj-textarea" name="description" placeholder="Describe the role and responsibilities..." value={form.description} onChange={handleChange} />
            </div>

            <div className="pj-group">
              <label className="pj-label">Requirements</label>
              <p className="pj-hint">Har requirement alag line mein likho</p>
              <textarea className="pj-textarea" name="requirements" placeholder={"2+ years React experience\nStrong JavaScript skills\nGood communication"} value={form.requirements} onChange={handleChange} />
            </div>

            {error && <div className="pj-err">⚠️ {error}</div>}

            <button className="pj-btn" onClick={handleSubmit} disabled={loading}>
              {loading ? "Posting..." : "Post Job"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PostJob;
