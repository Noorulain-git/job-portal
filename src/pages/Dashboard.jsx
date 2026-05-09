import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase/config";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { FiBriefcase, FiClock, FiCheckCircle, FiInbox } from "react-icons/fi";

const statusColors = {
  pending:  { bg: "#FEF3C7", color: "#92400E" },
  accepted: { bg: "#DCFCE7", color: "#166534" },
  rejected: { bg: "#FEF2F2", color: "#991B1B" },
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    const fetchApplications = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("applications")
        .select("*, jobs(title, company, location, type)")
        .eq("seeker_id", user.id)
        .order("applied_at", { ascending: false });
      setApplications(data || []);
      setLoading(false);
    };
    fetchApplications();
  }, [user]);

  const total    = applications.length;
  const pending  = applications.filter(a => a.status === "pending").length;
  const accepted = applications.filter(a => a.status === "accepted").length;

  return (
    <>
      <style>{`
        .db-page { background:#F8FAFC; min-height:100vh; font-family:Inter,sans-serif; }
        .db-main { max-width:860px; margin:0 auto; padding:24px 16px; }
        .db-heading { font-size:20px; font-weight:500; color:#1E293B; margin:0 0 20px; }
        .db-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-bottom:24px; }
        .db-stat { background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:20px; display:flex; flex-direction:column; align-items:center; gap:8px; }
        .db-stat-num { font-size:26px; font-weight:600; color:#1E293B; }
        .db-stat-lbl { font-size:13px; color:#64748B; }
        .db-card { background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:20px 24px; }
        .db-card-title { font-size:15px; font-weight:500; color:#1E293B; margin:0 0 16px; }
        .db-empty { text-align:center; padding:32px; display:flex; flex-direction:column; align-items:center; gap:8px; }
        .db-empty-title { font-size:16px; font-weight:500; color:#1E293B; margin:0; }
        .db-muted { font-size:14px; color:#64748B; margin:0; }
        .db-browse-btn { margin-top:8px; background:#2563EB; color:#fff; border:none; border-radius:8px; padding:10px 24px; font-size:14px; cursor:pointer; font-family:inherit; }
        .db-item { display:flex; justify-content:space-between; align-items:center; padding:14px 0; border-bottom:1px solid #F1F5F9; gap:12px; flex-wrap:wrap; }
        .db-item-title { font-size:14px; font-weight:500; color:#1E293B; margin:0 0 3px; }
        .db-item-sub { font-size:13px; color:#64748B; margin:0 0 3px; }
        .db-item-date { font-size:12px; color:#94A3B8; margin:0; }
        .db-badge { padding:4px 12px; border-radius:20px; font-size:12px; font-weight:500; white-space:nowrap; }
        @media(max-width:480px){
          .db-stats { grid-template-columns:1fr 1fr; }
          .db-card { padding:16px; }
        }
      `}</style>

      <div className="db-page">
        <Navbar />
        <div className="db-main">
          <h1 className="db-heading">My Dashboard</h1>

          <div className="db-stats">
            <div className="db-stat">
              <FiBriefcase size={20} color="#2563EB" />
              <div className="db-stat-num">{total}</div>
              <div className="db-stat-lbl">Jobs Applied</div>
            </div>
            <div className="db-stat">
              <FiClock size={20} color="#F59E0B" />
              <div className="db-stat-num">{pending}</div>
              <div className="db-stat-lbl">Pending</div>
            </div>
            <div className="db-stat">
              <FiCheckCircle size={20} color="#16A34A" />
              <div className="db-stat-num">{accepted}</div>
              <div className="db-stat-lbl">Accepted</div>
            </div>
          </div>

          <div className="db-card">
            <h2 className="db-card-title">My Applications</h2>

            {loading && <p className="db-muted">Loading...</p>}

            {!loading && applications.length === 0 && (
              <div className="db-empty">
                <FiInbox size={40} color="#94A3B8" />
                <p className="db-empty-title">No applications yet</p>
                <p className="db-muted">Apply for jobs to see them here</p>
                <button className="db-browse-btn" onClick={() => navigate("/")}>Browse Jobs</button>
              </div>
            )}

            {!loading && applications.map(app => (
              <div key={app.id} className="db-item">
                <div>
                  <p className="db-item-title">{app.jobs?.title}</p>
                  <p className="db-item-sub">{app.jobs?.company} · {app.jobs?.location}</p>
                  <p className="db-item-date">Applied: {new Date(app.applied_at).toLocaleDateString("en-PK")}</p>
                </div>
                <span className="db-badge" style={{ backgroundColor: statusColors[app.status]?.bg || "#F1F5F9", color: statusColors[app.status]?.color || "#475569" }}>
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
