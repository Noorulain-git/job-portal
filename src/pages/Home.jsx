import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FilterBar from "../components/FilterBar";
import JobCard from "../components/JobCard";
import { supabase } from "../supabase/config";
import { FiLoader, FiFrown, FiAlertCircle } from "react-icons/fi";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) setError("Failed to load jobs. Please try again.");
      else { setJobs(data); setFiltered(data); }
      setLoading(false);
    };
    fetchJobs();
  }, []);

  const handleSearch = ({ keyword, city }) => {
    const result = jobs.filter(job => {
      const matchKeyword = job.title.toLowerCase().includes(keyword.toLowerCase());
      const matchCity = city === "" || job.location === city;
      return matchKeyword && matchCity;
    });
    setFiltered(result);
  };

  const handleFilter = (filter) => {
    if (filter === "All Jobs") { setFiltered(jobs); return; }
    setFiltered(jobs.filter(job =>
      job.type?.toLowerCase().includes(filter.toLowerCase())
    ));
  };

  return (
    <>
      <style>{`
        .home { background:#F8FAFC; min-height:100vh; font-family:Inter,sans-serif; }
        .home-main { max-width:860px; margin:0 auto; padding:24px 16px; }
        .home-count { font-size:14px; color:#64748B; margin-bottom:16px; }
        .home-center { display:flex; flex-direction:column; align-items:center; padding:48px 16px; gap:12px; }
        .home-loading-text { color:#64748B; font-size:14px; }
        .home-err { background:#FEF2F2; border:1px solid #FECACA; border-radius:8px; padding:14px 18px; color:#EF4444; font-size:14px; display:flex; align-items:center; gap:8px; }
        .home-empty { text-align:center; padding:48px 16px; display:flex; flex-direction:column; align-items:center; gap:8px; }
        .home-empty-title { font-size:16px; font-weight:500; color:#1E293B; }
        .home-empty-sub { font-size:14px; color:#64748B; }
      `}</style>

      <div className="home">
        <Navbar />
        <Hero onSearch={handleSearch} />
        <div className="home-main">
          {!loading && (
            <p className="home-count">
              {filtered.length} {filtered.length === 1 ? "job" : "jobs"} found
            </p>
          )}

          <FilterBar onFilter={handleFilter} />

          {loading && (
            <div className="home-center">
              <FiLoader size={28} color="#2563EB" />
              <p className="home-loading-text">Loading jobs...</p>
            </div>
          )}

          {error && (
            <div className="home-err">
              <FiAlertCircle size={16} /> {error}
            </div>
          )}

          {!loading && !error && filtered.map(job => <JobCard key={job.id} job={job} />)}

          {!loading && !error && filtered.length === 0 && (
            <div className="home-empty">
              <FiFrown size={40} color="#94A3B8" />
              <p className="home-empty-title">No jobs found</p>
              <p className="home-empty-sub">Try a different search or filter</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
