import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiBriefcase, FiMail, FiLock, FiUser, FiUserPlus } from "react-icons/fi";
import { supabase } from "../supabase/config";

const Signup = () => {
  const [role, setRole] = useState("seeker");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password || !form.confirm) return setError("Please fill in all fields.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({ email: form.email, password: form.password });
    if (error) { setError(error.message); }
    else {
      await supabase.from("profiles").insert({ id: data.user.id, name: form.name, email: form.email, role });
      navigate("/");
    }
    setLoading(false);
  };

  return (
    <>
      <style>{`
        .su-page { display:flex; min-height:100vh; font-family:Inter,sans-serif; }
        .su-left { flex:1; background:#1E3A8A; padding:56px 48px; display:flex; flex-direction:column; justify-content:center; }
        .su-brand { color:#fff; font-size:24px; font-weight:600; display:flex; align-items:center; gap:10px; margin-bottom:48px; }
        .su-tagline { color:#fff; font-size:32px; font-weight:600; line-height:1.3; margin:0 0 16px; }
        .su-sub { color:#BFDBFE; font-size:15px; line-height:1.8; margin:0 0 40px; }
        .su-stats { display:flex; gap:32px; flex-wrap:wrap; }
        .su-stat { display:flex; flex-direction:column; gap:4px; }
        .su-stat-num { color:#fff; font-size:26px; font-weight:600; }
        .su-stat-lbl { color:#BFDBFE; font-size:13px; }
        .su-right { flex:1; background:#F8FAFC; display:flex; align-items:center; justify-content:center; padding:32px; }
        .su-card { background:#fff; border:1px solid #E2E8F0; border-radius:16px; padding:36px; width:100%; max-width:420px; box-shadow:0 4px 24px rgba(0,0,0,0.06); }
        .su-title { font-size:22px; font-weight:600; color:#1E293B; margin:0 0 6px; }
        .su-card-sub { font-size:14px; color:#64748B; margin:0 0 24px; }
        .su-roles { display:flex; gap:10px; margin-bottom:20px; }
        .su-role { flex:1; border-radius:8px; padding:10px; font-size:13px; cursor:pointer; font-family:inherit; border:1px solid #E2E8F0; background:#fff; color:#64748B; }
        .su-role.active { background:#EFF6FF; border:1.5px solid #2563EB; color:#2563EB; font-weight:500; }
        .su-group { margin-bottom:16px; }
        .su-label { display:block; font-size:13px; font-weight:500; color:#475569; margin-bottom:6px; }
        .su-wrap { display:flex; align-items:center; border:1px solid #E2E8F0; border-radius:8px; padding:0 12px; background:#F8FAFC; }
        .su-input { flex:1; border:none; outline:none; padding:11px 10px; font-size:14px; color:#1E293B; background:transparent; font-family:inherit; }
        .su-err { background:#FEF2F2; border:1px solid #FECACA; border-radius:8px; padding:10px 14px; color:#EF4444; font-size:13px; margin-bottom:16px; }
        .su-btn { width:100%; background:#2563EB; color:#fff; border:none; border-radius:8px; padding:12px; font-size:14px; font-weight:500; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; margin-bottom:20px; font-family:inherit; }
        .su-btn:disabled { background:#93C5FD; cursor:not-allowed; }
        .su-switch { text-align:center; font-size:14px; color:#64748B; margin:0; }
        .su-switch a { color:#2563EB; font-weight:500; text-decoration:none; }
        @media(max-width:768px){
          .su-left { display:none; }
          .su-right { padding:24px 16px; }
          .su-card { padding:28px 20px; }
        }
      `}</style>

      <div className="su-page">
        <div className="su-left">
          <div className="su-brand"><FiBriefcase size={28} /> JobBoard</div>
          <h1 className="su-tagline">Join thousands of professionals</h1>
          <p className="su-sub">Create your free account and start your journey to finding the perfect job or the perfect candidate.</p>
          <div className="su-stats">
            <div className="su-stat"><span className="su-stat-num">500+</span><span className="su-stat-lbl">Jobs Posted</span></div>
            <div className="su-stat"><span className="su-stat-num">200+</span><span className="su-stat-lbl">Companies</span></div>
            <div className="su-stat"><span className="su-stat-num">1000+</span><span className="su-stat-lbl">Job Seekers</span></div>
          </div>
        </div>

        <div className="su-right">
          <div className="su-card">
            <h2 className="su-title">Create Account</h2>
            <p className="su-card-sub">Fill in the details below to get started</p>

            <div className="su-roles">
              <button className={`su-role${role === "seeker" ? " active" : ""}`} onClick={() => setRole("seeker")}>🔍 Job Seeker</button>
              <button className={`su-role${role === "employer" ? " active" : ""}`} onClick={() => setRole("employer")}>🏢 Employer</button>
            </div>

            {[
              { name: "name", label: "Full Name", type: "text", placeholder: "e.g. Ahmed Khan", icon: <FiUser size={16} color="#94A3B8" /> },
              { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", icon: <FiMail size={16} color="#94A3B8" /> },
              { name: "password", label: "Password", type: "password", placeholder: "Min. 6 characters", icon: <FiLock size={16} color="#94A3B8" /> },
              { name: "confirm", label: "Confirm Password", type: "password", placeholder: "Re-enter your password", icon: <FiLock size={16} color="#94A3B8" /> },
            ].map(f => (
              <div className="su-group" key={f.name}>
                <label className="su-label">{f.label}</label>
                <div className="su-wrap">
                  {f.icon}
                  <input className="su-input" name={f.name} type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={handleChange} />
                </div>
              </div>
            ))}

            {error && <div className="su-err">⚠️ {error}</div>}

            <button className="su-btn" onClick={handleSubmit} disabled={loading}>
              <FiUserPlus size={16} /> {loading ? "Creating account..." : "Create Account"}
            </button>

            <p className="su-switch">Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
