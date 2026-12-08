
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchJobs() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          fresher_only: "true",
        });

        if (city.trim()) params.set("city", city.trim());
        if (query.trim()) params.set("q", query.trim());

        const response = await fetch(
          `https://job-feed-api-c9vp.onrender.com/jobs?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Unable to load jobs");
        }

        const data = await response.json();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchJobs();
  }, [city, query]);

  return (
    <main className="container">
      <header className="header">
        <div className="brand">Job<span>Feed</span></div>
        <span className="header-label">YOUR CAREER STARTS HERE</span>
      </header>

      <section className="hero">
        <h1>Find your first<br />great opportunity.</h1>
        <p className="subtitle">
          Discover jobs designed for freshers and early-career talent.
        </p>
      </section>


      <section className="results">
       
<div className="results-heading">
  <div className="results-title">
    <h2>Latest opportunities</h2>
    <p>{jobs.length} fresher jobs found</p>
  </div>

  <div className="results-filters">
    <input
      type="text"
      placeholder="Search jobs..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />

    <input
      type="text"
      placeholder="Filter city..."
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />
  </div>
</div>


        {loading && <p>Loading jobs...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && jobs.length === 0 && (
          <p>No jobs found. Try another search.</p>
        )}

        <div className="job-list">
          {jobs.map((job) => (
            <article className="job-card" key={job.id}>
              <div className="job-top">
                <span className="job-tag">FRESHER FRIENDLY</span>
                <span className="job-date">{job.posted_on}</span>
              </div>

              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>

              <div className="job-details">
                <span>📍 {job.city}</span>
                <span>💼 {job.experience}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
