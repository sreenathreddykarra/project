import React from 'react';

function JobDetails({job,appliedJobs,entryLevelMessage,onApply,onClearSelection }) {
  return(
    <aside className="details-panel">
      <div id="details-dragger" className="dragger" />
      {job ? (
        <div className="job-details-simple">
          <h2>{job.title}</h2>

          <h3>{job.company}</h3>

          <p>📍 {job.location} &nbsp;&nbsp; 💼 {job.employment_type}</p>

          <p>Salary: ${job.salary_from?.toLocaleString()} - ${job.salary_to?.toLocaleString()}</p>

          <section>
            <h4>Job Description</h4>
            <p>{job.description}</p>
          </section>

          <section>
            <h4>Requirements</h4>

            <p>{job.qualifications}</p>
          </section>

          {job.benefits&&(
            <section>
              <h4>Benefits</h4>
              <p>{job.benefits}</p>
            </section>

          )}

          <p><strong>Application Deadline:</strong> {job.application_deadline}</p>
          
          <button onClick={() => onApply(job)} className="apply-button">
            {appliedJobs.has(job.id) ? "Unapply" : "Apply for this Position"}
          </button>

          {entryLevelMessage && <div className="entry-level-message">{entryLevelMessage}</div>}

          <button onClick={onClearSelection} className="back-button">← Back to listings</button>

        </div>
      ):(
        <div style={{ padding: "2rem", color: "#64748b" }}>Select a job to see details.</div>
      )}
    </aside>
  );
}

export default JobDetails;