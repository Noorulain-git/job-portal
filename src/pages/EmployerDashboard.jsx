import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase/config";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import {
  FiBriefcase, FiUsers, FiCheckCircle,
  FiXCircle, FiTrash2, FiInbox
} from "react-icons/fi";

const statusColors = {
  pending:  { bg: "#FEF3C7", color: "#92400E" },
  accepted: { bg: "#DCFCE7", color: "#166534" },
  rejected: { bg: "#FEF2F2", color: "#991B1B" },
};

const EmployerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [appsLoading, setAppsLoading] = useState(false);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    fetchMyJobs();
  }, [user]);

  const fetchMyJobs = async () => {
    setLoading(true);
    const { data } = await supabase.from("jobs").select("*").eq("posted_by", user.id).order("created_at", { ascending: false });
    setJobs(data || []);
    setLoading(false);
  };

  const fetchApplications = async (jobId) => {
    setAppsLoading(true);
    setSelectedJob(jobId);
    const { data } = await supabase.from("applications").select("*, profiles(name, email)").eq("job_id", jobId).order("applied_at", { ascending: false });
    setApplications(data || []);
    setAppsLoading(false);
  };

  const updateStatus = async (appId, status) => {
    await supabase.from("applications").update({ status }).eq("id", appId);
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status } : a));
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm("Delete this job?")) return;
    await supabase.from("jobs").delete().eq("id", jobId);
    setJobs(prev => prev.filter(j => j.id !== jobId));
    if (selectedJob === jobId) { setSelectedJob(null); setApplications([]); }
  };

  return (
    <>
      <style>{`
        .ed-page { background:#F8FAFC; min-height:100vh; font-family:Inter,sans-serif; }
        .ed-main { max-width:1100px; margin:0 auto; padding:24px 16px; }
        .ed-heading { font-size:20px; font-weight:500; color:#1E293B; margin:0 0 20px; }
        .ed-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-bottom:24px; }
        .ed-stat { background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:20px; display:flex; flex-direction:column; align-items:center; gap:8px; }
        .ed-stat-num { font-size:26px; font-weight:600; color:#1E293B; }
        .ed-stat-lbl { font-size:13px; color:#64748B; }
        .ed-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
        .ed-card { background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:20px 24px; }
        .ed-card-title { font-size:15px; font-weight:500; color:#1E293B; margin:0 0 16px; }
        .ed-muted { font-size:13px; color:#94A3B8; }
        .ed-empty { display:flex; flex-direction:column; align-items:center; gap:8px; padding:24px; }
        .ed-empty-title { font-size:14px; font-weight:500; color:#1E293B; margin:0; }
        .ed-post-btn { background:#2563EB; color:#fff; border:none; border-radius:8px; padding:8px 20px; font-size:13px; cursor:pointer; font-family:inherit; }
        .ed-job { display:flex; justify-content:space-between; align-items:center; padding:12px; border-radius:8px; border:1px solid; margin-bottom:8px; cursor:pointer; transition:all 0.15s; }
        .ed-job-title { font-size:14px; font-weight:500; color:#1E293B; margin:0 0 3px; }
        .ed-job-sub { font-size:12px; color:#64748B; margin:0; }
        .ed-del-btn { background:none; border:none; color:#EF4444; cursor:pointer; padding:4px; line-height:0; }
        .ed-app { display:flex; justify-content:space-between; padding:12px 0; border-bottom:1px solid #F1F5F9; gap:8px; flex-wrap:wrap; }
        .ed-app-name { font-size:14px; font-weight:500; color:#1E293B; margin:0 0 3px; }
        .ed-app-email { font-size:12px; color:#64748B; margin:0 0 3px; }
        .ed-app-date { font-size:12px; color:#94A3B8; margin:0; }
        .ed-app-right { display:flex; flex-direction:column; align-items:flex-end; gap:8px; flex-shrink:0; }
        .ed-status { padding:3px 10px; border-radius:20px; font-size:12px; font-weight:500; }
        .ed-actions { display:flex; gap:6px; }
        .ed-accept { background:#F0FDF4; color:#166534; border:1px solid #BBF7D0; border-radius:6px; padding:5px 10px; font-size:12px; cursor:pointer; display:flex; align-items:center; gap:4px; font-family:inherit; }
        .ed-reject { background:#FEF2F2; color:#991B1B; border:1px solid #FECACA; border-radius:6px; padding:5px 10px; font-size:12px; cursor:pointer; display:flex; align-items:center; gap:4px; font-family:inherit; }
        @media(max-width:700px){
          .ed-grid { grid-template-columns:1fr; }
          .ed-stats { grid-template-columns:1fr 1fr; }
        }
        @media(max-width:480px){
          .ed-card { padding:16px; }
        }
      `}</style>

      <div className="ed-page">
        <Navbar />
        <div className="ed-main">
          <h1 className="ed-heading">Employer Dashboard</h1>

          <div className="ed-stats">
            <div className="ed-stat">
              <FiBriefcase size={20} color="#2563EB" />
              <div className="ed-stat-num">{jobs.length}</div>
              <div className="ed-stat-lbl">Jobs Posted</div>
            </div>
            <div className="ed-stat">
              <FiUsers size={20} color="#F59E0B" />
              <div className="ed-stat-num">{applications.length}</div>
              <div className="ed-stat-lbl">Applications</div>
            </div>
            <div className="ed-stat">
              <FiCheckCircle size={20} color="#16A34A" />
              <div className="ed-stat-num">{applications.filter(a => a.status === "accepted").length}</div>
              <div className="ed-stat-lbl">Accepted</div>
            </div>
          </div>

          <div className="ed-grid">
            {/* Jobs List */}
            <div className="ed-card">
              <h2 className="ed-card-title">My Posted Jobs</h2>
              {loading && <p className="ed-muted">Loading...</p>}
              {!loading && jobs.length === 0 && (
                <div className="ed-empty">
                  <FiInbox size={36} color="#94A3B8" />
                  <p className="ed-empty-title">No jobs posted yet</p>
                  <button className="ed-post-btn" onClick={() => navigate("/post-job")}>Post a Job</button>
                </div>
              )}
              {jobs.map(job => (
                <div
                  key={job.id}
                  className="ed-job"
                  style={{ borderColor: selectedJob === job.id ? "#2563EB" : "#F1F5F9", backgroundColor: selectedJob === job.id ? "#EFF6FF" : "#fff" }}
                  onClick={() => fetchApplications(job.id)}
                >
                  <div>
                    <p className="ed-job-title">{job.title}</p>
                    <p className="ed-job-sub">{job.company} · {job.location}</p>
                    <p className="ed-job-sub">{job.type}</p>
                  </div>
                  <button className="ed-del-btn" onClick={e => { e.stopPropagation(); deleteJob(job.id); }} title="Delete job">
                    <FiTrash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            {/* Applications Panel */}
            <div className="ed-card">
              <h2 className="ed-card-title">
                {selectedJob ? "Applications" : "Select a job to view applications"}
              </h2>
              {!selectedJob && (
                <div className="ed-empty">
                  <FiUsers size={36} color="#94A3B8" />
                  <p className="ed-muted">Click a job on the left</p>
                </div>
              )}
              {appsLoading && <p className="ed-muted">Loading...</p>}
              {!appsLoading && selectedJob && applications.length === 0 && (
                <div className="ed-empty">
                  <FiInbox size={36} color="#94A3B8" />
                  <p className="ed-empty-title">No applications yet</p>
                </div>
              )}
              {!appsLoading && applications.map(app => (
                <div key={app.id} className="ed-app">
                  <div>
                    <p className="ed-app-name">{app.profiles?.name || "Applicant"}</p>
                    <p className="ed-app-email">{app.profiles?.email}</p>
                    <p className="ed-app-date">{new Date(app.applied_at).toLocaleDateString("en-PK")}</p>
                  </div>
                  <div className="ed-app-right">
                    <span className="ed-status" style={{ backgroundColor: statusColors[app.status]?.bg || "#F1F5F9", color: statusColors[app.status]?.color || "#475569" }}>
                      {app.status}
                    </span>
                    {app.status === "pending" && (
                      <div className="ed-actions">
                        <button className="ed-accept" onClick={() => updateStatus(app.id, "accepted")}><FiCheckCircle size={14} /> Accept</button>
                        <button className="ed-reject" onClick={() => updateStatus(app.id, "rejected")}><FiXCircle size={14} /> Reject</button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployerDashboard;
