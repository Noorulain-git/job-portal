import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiBriefcase, FiLogIn, FiLogOut, FiPlusCircle,
  FiUser, FiLayout, FiMenu, FiX
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../supabase/config";

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setMenuOpen(false);
    navigate("/login");
  };

  const close = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        .nb { background:#2563EB; padding:14px 24px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; position:relative; }
        .nb-logo { color:#fff; font-size:18px; font-weight:500; text-decoration:none; display:flex; align-items:center; gap:8px; }
        .nb-desktop { display:flex; align-items:center; gap:12px; }
        .nb-link { color:#fff; text-decoration:none; font-size:14px; display:flex; align-items:center; gap:5px; }
        .nb-outline { color:#fff; border:1px solid rgba(255,255,255,0.5); padding:7px 16px; border-radius:8px; text-decoration:none; font-size:14px; display:flex; align-items:center; gap:6px; }
        .nb-solid { background:#fff; color:#2563EB; padding:7px 16px; border-radius:8px; text-decoration:none; font-size:14px; font-weight:500; display:flex; align-items:center; gap:6px; }
        .nb-logout { background:rgba(255,255,255,0.15); color:#fff; border:none; padding:7px 16px; border-radius:8px; font-size:14px; cursor:pointer; display:flex; align-items:center; gap:6px; font-family:inherit; }
        .nb-burger { display:none; background:none; border:none; cursor:pointer; padding:4px; line-height:0; }
        .nb-mobile { display:none; flex-direction:column; width:100%; padding-top:12px; gap:6px; }
        .nb-mobile.open { display:flex; }
        .nb-mlink { color:#fff; text-decoration:none; font-size:15px; padding:10px 12px; border-radius:8px; display:flex; align-items:center; gap:8px; background:rgba(255,255,255,0.1); }
        .nb-mbtn { color:#fff; background:rgba(255,255,255,0.1); border:none; font-size:15px; padding:10px 12px; border-radius:8px; cursor:pointer; display:flex; align-items:center; gap:8px; width:100%; font-family:inherit; }
        @media(max-width:768px){
          .nb-desktop { display:none !important; }
          .nb-burger { display:block !important; }
        }
      `}</style>

      <nav className="nb">
        <Link to="/" className="nb-logo" onClick={close}>
          <FiBriefcase size={22} /> JobBoard
        </Link>

        {/* Desktop */}
        <div className="nb-desktop">
          <Link to="/" className="nb-link">Browse Jobs</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="nb-link"><FiUser size={15} /> Dashboard</Link>
              <Link to="/employer-dashboard" className="nb-link"><FiLayout size={15} /> Employer</Link>
              <Link to="/post-job" className="nb-outline"><FiPlusCircle size={15} /> Post a Job</Link>
              <button className="nb-logout" onClick={handleLogout}><FiLogOut size={15} /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nb-outline"><FiLogIn size={15} /> Sign In</Link>
              <Link to="/post-job" className="nb-solid"><FiPlusCircle size={15} /> Post a Job</Link>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button className="nb-burger" onClick={() => setMenuOpen(o => !o)}>
          {menuOpen ? <FiX size={24} color="#fff" /> : <FiMenu size={24} color="#fff" />}
        </button>

        {/* Mobile dropdown */}
        <div className={`nb-mobile${menuOpen ? " open" : ""}`}>
          <Link to="/" className="nb-mlink" onClick={close}>Browse Jobs</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="nb-mlink" onClick={close}><FiUser size={15} /> Dashboard</Link>
              <Link to="/employer-dashboard" className="nb-mlink" onClick={close}><FiLayout size={15} /> Employer</Link>
              <Link to="/post-job" className="nb-mlink" onClick={close}><FiPlusCircle size={15} /> Post a Job</Link>
              <button className="nb-mbtn" onClick={handleLogout}><FiLogOut size={15} /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nb-mlink" onClick={close}><FiLogIn size={15} /> Sign In</Link>
              <Link to="/post-job" className="nb-mlink" onClick={close}><FiPlusCircle size={15} /> Post a Job</Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
