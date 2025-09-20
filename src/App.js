// src/App.js
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import JobList from './components/JobList';
import JobDetails from './components/JobDetails';
import JobFilters from './components/JobFilters';
import SignInModal from './components/SignInModal';
import { useJobs } from './hooks/useJobs';
import { useResizablePanel } from './hooks/useResizablePanel';
import './App.css';

function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [role, setRole] = useState('Job Seeker');
  const [showSignIn, setShowSignIn] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState(new Set());
  const [entryLevelMessage, setEntryLevelMessage] = useState("");

  const [filters, setFilters] = useState({
    term: '',
    location: '',
    experience: { "Entry Level": false, "Mid Level": false, "Senior Level": false },
  });

  const { jobs, setJobs, loading, error } = useJobs();
  const { detailsWidth } = useResizablePanel('details-dragger');

  const filteredJobs = useMemo(() => {
    let result = [...jobs];
    const { term, location, experience } = filters;
    const activeExp = Object.keys(experience).filter(key => experience[key]);

    if (term) {
      const lowerTerm = term.toLowerCase();
      result = result.filter(j => j.title.toLowerCase().includes(lowerTerm) || j.company.toLowerCase().includes(lowerTerm));
    }
    if (location) {
      const lowerLoc = location.toLowerCase();
      result = result.filter(j => j.location.toLowerCase().includes(lowerLoc));
    }
    if (activeExp.length) {
      result = result.filter(j => {
        const quals = (j.qualifications || "").toLowerCase();
        return activeExp.some(level => {
          if (level === "Entry Level") return quals.includes("entry") || quals.match(/([0-1])\s*year/);
          if (level === "Mid Level") return quals.includes("mid") || quals.match(/([2-4])\s*year/);
          if (level === "Senior Level") return quals.includes("senior") || quals.match(/([5-7])\s*year/);
          return false;
        });
      });
    }
    return result;
  }, [jobs, filters]);

  const handleSignOut = () => {
    setSignedIn(false);
    setRole('Job Seeker');
    setAppliedJobs(new Set());
  };

  const handleSwitchRole = () => {
    setAppliedJobs(new Set());
    setRole(r => r === 'Job Seeker' ? 'Recruiter' : 'Job Seeker');
  };

  const handleDeleteJob = (jobId) => {
    setJobs(prev => prev.filter(job => job.id !== jobId));
    if (selectedJob?.id === jobId) setSelectedJob(null);
    setAppliedJobs(prev => {
      const newSet = new Set(prev);
      newSet.delete(jobId);
      return newSet;
    });
  };

  const handleApply = (job) => {
    if (role !== 'Job Seeker') return alert('Only job seekers can apply.');
    if ((job.qualifications || "").toLowerCase().includes("entry")) {
      setEntryLevelMessage("Sorry, we are not hiring freshers currently.");
      setTimeout(() => setEntryLevelMessage(""), 4000);
      return;
    }
    setEntryLevelMessage("");
    setAppliedJobs(prev => {
      const newSet = new Set(prev);
      newSet.has(job.id) ? newSet.delete(job.id) : newSet.add(job.id);
      return newSet;
    });
  };

  return (
    <div className="App">
      <Header
        signedIn={signedIn}
        role={role}
        onSwitchRole={handleSwitchRole}
        onSignInClick={() => setShowSignIn(true)}
        onSignOut={handleSignOut}
      />

      {showSignIn && (
        <SignInModal
          onClose={() => setShowSignIn(false)}
          onSignIn={() => {
            setSignedIn(true);
            setShowSignIn(false);
          }}
        />
      )}

      <main className="two-col-layout" style={{ gridTemplateColumns: `1fr ${detailsWidth}px` }}>
        <section className="middle">
          <JobFilters filters={filters} setFilters={setFilters} />
          <div className="jobs-info">
            <h2>Job Openings</h2>
            <p>{filteredJobs.length} jobs found</p>
          </div>
          <JobList
            jobs={filteredJobs}
            loading={loading}
            error={error}
            role={role}
            signedIn={signedIn}
            onSelectJob={job => { setSelectedJob(job); setEntryLevelMessage(""); }}
            onDeleteJob={handleDeleteJob}
          />
        </section>

        <JobDetails
          job={selectedJob}
          appliedJobs={appliedJobs}
          entryLevelMessage={entryLevelMessage}
          onApply={handleApply}
          onClearSelection={() => setSelectedJob(null)}
        />
      </main>
    </div>
  );
}

export default App;