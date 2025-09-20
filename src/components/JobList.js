import React from 'react';

function JobList({jobs,loading,error,role,signedIn,onSelectJob,onDeleteJob }) {
  if (loading) return <div className="loading">Loading jobs...</div>;

  if (error) return <div className="error">Error: {error}</div>;

  if (jobs.length===0) return <p>No jobs found matching your criteria.</p>;

  return(
    <div className="jobs-list" style={{ maxHeight: '60vh', overflowY: 'auto' }}>
      {jobs.map(job=>(
        <div key={job.id} onClick={()=>onSelectJob(job)}className="job-card-simple">
          <h3>{job.title}</h3>

          <p>{job.company}</p>

          <p><i>{job.location}</i></p>

          {role==="Recruiter"&&signedIn&&(
            <button
              className="delete-btn"
              onClick={e=>{e.stopPropagation();onDeleteJob(job.id);}}
            >
              Delete
            </button>

          )}
        </div>

      ))}
    </div>
    
  );
}

export default JobList;