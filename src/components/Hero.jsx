import { useState } from "react";
import { FiSearch, FiMapPin } from "react-icons/fi";

const Hero = ({ onSearch }) => {
  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("");

  const handleSearch = () => onSearch({ keyword, city });

  return (
    <>
      <style>{`
        .hero { background:#1E3A8A; padding:48px 24px; text-align:center; }
        .hero h1 { color:#fff; font-size:26px; font-weight:500; margin:0 0 8px; }
        .hero p { color:#BFDBFE; font-size:14px; margin:0 0 24px; }
        .hero-bar { display:flex; gap:10px; max-width:620px; margin:0 auto; flex-wrap:wrap; }
        .hero-field { flex:1 1 180px; display:flex; align-items:center; gap:8px; background:#fff; border-radius:8px; padding:0 12px; min-width:0; }
        .hero-field input, .hero-field select { flex:1; border:none; outline:none; padding:11px 0; font-size:14px; color:#1E293B; background:transparent; min-width:0; font-family:inherit; cursor:pointer; }
        .hero-btn { flex:1 1 100%; background:#F59E0B; color:#fff; border:none; padding:11px 24px; border-radius:8px; font-size:14px; font-weight:500; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px; font-family:inherit; }
        @media(min-width:540px){ .hero-btn { flex:0 0 auto; } }
        @media(max-width:480px){ .hero h1 { font-size:22px; } }
      `}</style>

      <div className="hero">
        <h1>Find your dream job today</h1>
        <p>Browse thousands of jobs from top companies in Pakistan</p>

        <div className="hero-bar">
          <div className="hero-field">
            <FiSearch size={16} color="#94A3B8" style={{ flexShrink: 0 }} />
            <input
              placeholder="Job title or keyword..."
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
            />
          </div>

          <div className="hero-field">
            <FiMapPin size={16} color="#94A3B8" style={{ flexShrink: 0 }} />
            <select value={city} onChange={e => setCity(e.target.value)}>
              <option value="">All Cities</option>
              <option value="Karachi">Karachi</option>
              <option value="Lahore">Lahore</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
            </select>
          </div>

          <button className="hero-btn" onClick={handleSearch}>
            <FiSearch size={16} /> Search
          </button>
        </div>
      </div>
    </>
  );
};

export default Hero;
