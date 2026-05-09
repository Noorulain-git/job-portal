import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiBriefcase, FiMail, FiLock, FiLogIn } from "react-icons/fi";
import { supabase } from "../supabase/config";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async () => {
    if (!form.email || !form.password) return setError("Please fill in all fields.");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
    if (error) setError(error.message);
    else navigate("/");
    setLoading(false);
  };

  return (
    <>
      <style>{`
        .login-page { display:flex; min-height:100vh; font-family:Inter,sans-serif; }
        .login-left { flex:1; background:#1E3A8A; padding:56px 48px; display:flex; flex-direction:column; justify-content:center; }
        .login-brand { color:#fff; font-size:24px; font-weight:600; display:flex; align-items:center; gap:10px; margin-bottom:48px; }
        .login-tagline { color:#fff; font-size:32px; font-weight:600; line-height:1.3; margin:0 0 16px; }
        .login-sub { color:#BFDBFE; font-size:15px; line-height:1.8; margin:0 0 40px; }
        .login-features { display:flex; flex-direction:column; gap:12px; }
        .login-feat { color:#fff; font-size:14px; background:rgba(255,255,255,0.1); padding:10px 16px; border-radius:8px; }
        .login-right { flex:1; background:#F8FAFC; display:flex; align-items:center; justify-content:center; padding:32px; }
        .login-card { background:#fff; border:1px solid #E2E8F0; border-radius:16px; padding:36px; width:100%; max-width:420px; box-shadow:0 4px 24px rgba(0,0,0,0.06); }
        .login-title { font-size:22px; font-weight:600; color:#1E293B; margin:0 0 6px; }
        .login-card-sub { font-size:14px; color:#64748B; margin:0 0 28px; }
        .login-group { margin-bottom:18px; }
        .login-label-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; }
        .login-label { font-size:13px; font-weight:500; color:#475569; display:block; margin-bottom:6px; }
        .login-forgot { font-size:13px; color:#2563EB; cursor:pointer; }
        .login-wrap { display:flex; align-items:center; border:1px solid #E2E8F0; border-radius:8px; padding:0 12px; background:#F8FAFC; }
        .login-input { flex:1; border:none; outline:none; padding:11px 10px; font-size:14px; color:#1E293B; background:transparent; font-family:inherit; }
        .login-err { background:#FEF2F2; border:1px solid #FECACA; border-radius:8px; padding:10px 14px; color:#EF4444; font-size:13px; margin-bottom:16px; }
        .login-btn { width:100%; background:#2563EB; color:#fff; border:none; border-radius:8px; padding:12px; font-size:14px; font-weight:500; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; margin-bottom:20px; font-family:inherit; }
        .login-btn:disabled { background:#93C5FD; cursor:not-allowed; }
        .login-divider { display:flex; align-items:center; gap:12px; margin-bottom:20px; }
        .login-divider-line { flex:1; height:1px; background:#E2E8F0; }
        .login-divider-text { font-size:13px; color:#94A3B8; }
        .login-switch { text-align:center; font-size:14px; color:#64748B; margin:0; }
        .login-switch a { color:#2563EB; font-weight:500; text-decoration:none; }
        @media(max-width:768px){
          .login-left { display:none; }
          .login-right { padding:24px 16px; }
          .login-card { padding:28px 20px; }
        }
      `}</style>

      <div className="login-page">
        <div className="login-left">
          <div className="login-brand"><FiBriefcase size={28} /> JobBoard</div>
          <h1 className="login-tagline">Welcome back!</h1>
          <p className="login-sub">Sign in to access your dashboard, track applications, and discover new opportunities.</p>
          <div className="login-features">
            <div className="login-feat">✅ Track your job applications</div>
            <div className="login-feat">✅ Get notified for new jobs</div>
            <div className="login-feat">✅ Connect with top employers</div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-card">
            <h2 className="login-title">Sign In</h2>
            <p className="login-card-sub">Enter your credentials to continue</p>

            <div className="login-group">
              <label className="login-label">Email Address</label>
              <div className="login-wrap">
                <FiMail size={16} color="#94A3B8" />
                <input className="login-input" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} />
              </div>
            </div>

            <div className="login-group">
              <div className="login-label-row">
                <label className="login-label" style={{ margin: 0 }}>Password</label>
                <span className="login-forgot">Forgot password?</span>
              </div>
              <div className="login-wrap">
                <FiLock size={16} color="#94A3B8" />
                <input className="login-input" name="password" type="password" placeholder="Enter your password" value={form.password} onChange={handleChange} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
              </div>
            </div>

            {error && <div className="login-err">⚠️ {error}</div>}

            <button className="login-btn" onClick={handleSubmit} disabled={loading}>
              <FiLogIn size={16} /> {loading ? "Signing in..." : "Sign In"}
            </button>

            <div className="login-divider">
              <div className="login-divider-line" />
              <span className="login-divider-text">or</span>
              <div className="login-divider-line" />
            </div>

            <p className="login-switch">Don't have an account? <Link to="/signup">Create one free</Link></p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
