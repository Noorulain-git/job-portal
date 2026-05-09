import { useNavigate } from "react-router-dom";
import { FiClock, FiDollarSign, FiBookmark, FiMapPin } from "react-icons/fi";

const badgeColors = {
  "Full Time":  { bg: "#DCFCE7", color: "#166534" },
  "Part Time":  { bg: "#FEF3C7", color: "#92400E" },
  "Remote":     { bg: "#EFF6FF", color: "#1D4ED8" },
  "Internship": { bg: "#F3E8FF", color: "#6B21A8" },
  "Freelance":  { bg: "#FFF7ED", color: "#C2410C" },
};

const logoColors = ["#EFF6FF", "#FEF3C7", "#F0FDF4", "#FDF4FF", "#FFF7ED"];
const getLogoColor = (name) => logoColors[name.charCodeAt(0) % logoColors.length];

const getTimeAgo = (dateStr) => {
  const days = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? "s" : ""} ago`;
};

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        .jc { background:#fff; border:1px solid #E2E8F0; border-radius:12px; padding:16px 20px; cursor:pointer; margin-bottom:12px; transition:border-color 0.15s; }
        .jc:hover { border-color:#2563EB; }
        .jc-top { display:flex; align-items:flex-start; gap:14px; }
        .jc-logo { width:48px; height:48px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:600; color:#1D4ED8; flex-shrink:0; }
        .jc-info { flex:1; min-width:0; }
        .jc-title { font-size:15px; font-weight:500; color:#1E293B; margin-bottom:4px; }
        .jc-company { font-size:13px; color:#64748B; display:flex; align-items:center; gap:4px; flex-wrap:wrap; }
        .jc-meta { display:flex; gap:10px; margin-top:10px; flex-wrap:wrap; align-items:center; }
        .jc-tag { font-size:12px; color:#64748B; display:flex; align-items:center; gap:4px; }
        .jc-badge { padding:3px 10px; border-radius:20px; font-size:12px; font-weight:500; }
        .jc-save { background:none; border:1px solid #E2E8F0; border-radius:8px; padding:7px 10px; cursor:pointer; color:#64748B; display:flex; align-items:center; flex-shrink:0; }
        @media(max-width:480px){
          .jc { padding:14px 16px; }
          .jc-save { display:none; }
        }
      `}</style>

      <div className="jc" onClick={() => navigate(`/jobs/${job.id}`)}>
        <div className="jc-top">
          <div className="jc-logo" style={{ backgroundColor: getLogoColor(job.company) }}>
            {job.company.slice(0, 3).toUpperCase()}
          </div>

          <div className="jc-info">
            <div className="jc-title">{job.title}</div>
            <div className="jc-company">
              {job.company}
              <span style={{ margin: "0 2px" }}>·</span>
              <FiMapPin size={12} /> {job.location}
            </div>
            <div className="jc-meta">
              <span className="jc-tag"><FiClock size={12} /> {getTimeAgo(job.created_at)}</span>
              <span className="jc-tag"><FiDollarSign size={12} /> {job.salary}</span>
              {job.type && (
                <span className="jc-badge" style={{
                  backgroundColor: badgeColors[job.type]?.bg || "#F1F5F9",
                  color: badgeColors[job.type]?.color || "#475569",
                }}>
                  {job.type}
                </span>
              )}
            </div>
          </div>

          <button className="jc-save" onClick={e => e.stopPropagation()} title="Save job">
            <FiBookmark size={16} />
          </button>
        </div>
      </div>
    </>
  );
};

export default JobCard;
