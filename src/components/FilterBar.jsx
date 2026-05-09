import { useState } from "react";
import { FiBriefcase, FiWifi, FiClock, FiSun, FiBook, FiCode, FiLayout } from "react-icons/fi";

const filters = [
  { label: "All Jobs",   icon: <FiBriefcase size={13} /> },
  { label: "Remote",     icon: <FiWifi size={13} /> },
  { label: "Full Time",  icon: <FiClock size={13} /> },
  { label: "Part Time",  icon: <FiSun size={13} /> },
  { label: "Internship", icon: <FiBook size={13} /> },
  { label: "Tech",       icon: <FiCode size={13} /> },
  { label: "Design",     icon: <FiLayout size={13} /> },
];

const FilterBar = ({ onFilter }) => {
  const [active, setActive] = useState("All Jobs");

  const handleClick = (label) => {
    setActive(label);
    onFilter(label);
  };

  return (
    <>
      <style>{`
        .fb { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px; }
        .fb-chip { padding:6px 14px; border-radius:20px; border:1px solid #E2E8F0; background:#fff; color:#64748B; font-size:13px; cursor:pointer; display:flex; align-items:center; gap:5px; font-family:inherit; white-space:nowrap; }
        .fb-chip.active { background:#2563EB; color:#fff; border-color:#2563EB; }
      `}</style>
      <div className="fb">
        {filters.map(f => (
          <button
            key={f.label}
            className={`fb-chip${active === f.label ? " active" : ""}`}
            onClick={() => handleClick(f.label)}
          >
            {f.icon} {f.label}
          </button>
        ))}
      </div>
    </>
  );
};

export default FilterBar;
