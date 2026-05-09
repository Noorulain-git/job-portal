import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabase/config";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { FiArrowLeft, FiMapPin, FiDollarSign, FiLoader, FiCheckCircle, FiSend } from "react-icons/fi";

const badgeColors = {
  "Full Time":  { bg: "#DCFCE7", color: "#166534" },
  "Part Time":  { bg: "#FEF3C7", color: "#92400E" },
  "Remote":     { bg: "#EFF6FF", color: "#1D4ED8" },
  "Internship": { bg: "#F3E8FF", color: "#6B21A8" },
  "Freelance":  { bg: "#FFF7ED", color: "#C2410C" },
};

const logoColors = ["#EFF6FF", "#FEF3C7", "#F0FDF4", "#FDF4FF", "#FFF7ED"];
const getLogoColor = (name) => logoColors[name.charCodeAt(0) % logoColors.length];

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [applyError, setApplyError] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("jobs").select("*").eq("id", id).single();
      if (error) setError("Job not found or failed to load.");
      else setJob(data);
      setLoading(false);
    };
    fetchJob();
  }, [id]);

  useEffect(() => {
    if (!user || !id) return;
    supabase.from("applications").select("id").eq("job_id", id).eq("seeker_id", user.id).single()
      .then(({ data }) => { if (data) setApplied(true); });
  }, [user, id]);

  const handleApply = async () => {
    if (!user) { navigate("/login"); return; }
    setApplying(true); setApplyError("");
    const { error } = await supabase.from("applications").insert({ job_id: id, seeker_id: user.id, status: "pending", applied_at: new Date().toISOString() });
    if (error) setApplyError("Failed to apply. Please try again.");
    else setApplied(true);
    setApplying(false);
  };

  return (
    <>
      <style>{`
        .jd-page { background:#F8FAFC; min-height:100vh; font-family:Inter,sans-serif; }
        .jd-main { max-width:860px; margin:0 auto; padding:24px 16px; }
        .jd-center { display:flex; flex-direction:column; align-items:center; padding:64px 16px; gap:12px; }
        .jd-back { background:none; border:none; color:#2563EB; font-size:14px; cursor:pointer; margin-bottom:16px; padding:0; display:flex; align-items:center; gap:6px; font-family:inherit; }
        .jd-card { background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:20px 24px; margin-bottom:16px; }
        .jd-header { display:flex; align-items:center; gap:16px; margin-bottom:16px; flex-wrap:wrap; }
        .jd-logo { width:52px; height:52px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:600; color:#1D4ED8; flex-shrink:0; }
        .jd-title { font-size:20px; font-weight:500; color:#1E293B; margin:0 0 4px; }
        .jd-sub { font-size:14px; color:#64748B; display:flex; align-items:center; gap:4px; flex-wrap:wrap; margin:0; }
        .jd-badges { display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:16px; }
        .jd-badge { padding:4px 12px; border-radius:20px; font-size:12px; font-weight:500; }
        .jd-salary { font-size:13px; color:#64748B; display:flex; align-items:center; gap:4px; }
        .jd-apply-btn { background:#2563EB; color:#fff; border:none; padding:12px 0; border-radius:8px; font-size:14px; font-weight:500; cursor:pointer; width:100%; display:flex; align-items:center; justify-content:center; gap:8px; font-family:inherit; }
        .jd-apply-btn:disabled { background:#93C5FD; cursor:not-allowed; }
        .jd-applied { background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:12px 16px; display:flex; align-items:center; gap:8px; color:#166534; font-size:14px; font-weight:500; }
        .jd-err { background:#FEF2F2; border:1px solid #FECACA; border-radius:8px; padding:10px 14px; color:#EF4444; font-size:13px; margin-bottom:12px; }
        .jd-section-title { font-size:15px; font-weight:500; color:#1E293B; margin:0 0 12px; }
        .jd-desc { font-size:14px; color:#64748B; line-height:1.7; margin:0; }
        .jd-req { display:flex; gap:8px; font-size:14px; color:#64748B; padding:4px 0; }
        @media(max-width:480px){
          .jd-card { padding:16px; }
          .jd-title { font-size:17px; }
        }
      `}</style>

      <div className="jd-page">
        <Navbar />
        <div className="jd-main">
          {loading && (
            <div className="jd-center">
              <FiLoader size={28} color="#2563EB" />
              <p style={{ color: "#64748B", fontSize: "14px" }}>Loading job...</p>
            </div>
          )}

          {!loading && (error || !job) && (
            <div className="jd-center">
              <p style={{ fontSize: "16px", fontWeight: 500, color: "#1E293B" }}>Job not found</p>
              <button className="jd-back" onClick={() => navigate("/")}>
                <FiArrowLeft size={14} /> Back to Jobs
              </button>
            </div>
          )}

          {!loading && job && (
            <>
              <button className="jd-back" onClick={() => navigate("/")}>
                <FiArrowLeft size={14} /> Back to Jobs
              </button>

              <div className="jd-card">
                <div className="jd-header">
                  <div className="jd-logo" style={{ backgroundColor: getLogoColor(job.company) }}>
                    {job.company.slice(0, 3).toUpperCase()}
                  </div>
                  <div>
                    <h1 className="jd-title">{job.title}</h1>
                    <p className="jd-sub">
                      {job.company}
                      <span style={{ margin: "0 2px" }}>·</span>
                      <FiMapPin size={12} /> {job.location}
                    </p>
                  </div>
                </div>

                <div className="jd-badges">
                  {job.type && (
                    <span className="jd-badge" style={{ backgroundColor: badgeColors[job.type]?.bg || "#F1F5F9", color: badgeColors[job.type]?.color || "#475569" }}>
                      {job.type}
                    </span>
                  )}
                  <span className="jd-salary"><FiDollarSign size={13} /> {job.salary}</span>
                </div>

                {applyError && <div className="jd-err">{applyError}</div>}

                {applied ? (
                  <div className="jd-applied"><FiCheckCircle size={18} color="#16A34A" /> You have already applied for this job!</div>
                ) : (
                  <button className="jd-apply-btn" onClick={handleApply} disabled={applying}>
                    {applying ? <><FiLoader size={15} /> Applying...</> : <><FiSend size={15} /> Apply Now</>}
                  </button>
                )}
              </div>

              {job.description && (
                <div className="jd-card">
                  <h2 className="jd-section-title">About the Role</h2>
                  <p className="jd-desc">{job.description}</p>
                </div>
              )}

              {job.requirements && (
                <div className="jd-card">
                  <h2 className="jd-section-title">Requirements</h2>
                  {(Array.isArray(job.requirements) ? job.requirements : job.requirements.split("\n").filter(Boolean)).map((req, i) => (
                    <div key={i} className="jd-req">
                      <FiCheckCircle size={14} color="#2563EB" style={{ marginTop: "2px", flexShrink: 0 }} />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default JobDetail;
