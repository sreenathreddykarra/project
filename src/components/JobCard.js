import React from 'react';
import './JobCard.css';

const JobCard=({job,onClick})=>{
  const formatSalary=(from,to)=>{
    const formatNumber=(num)=>{
      if (num>=1000){
        return `$${(num/1000).toFixed(0)}k`;
      }
      return `$${num}`;
    };
    return `${formatNumber(from)}-${formatNumber(to)}`;
  };

  return(
    <div className="job-card" onClick={onClick}>
      <div className="job-card-header">
        <div className="company-info">
          <div className="company-avatar">
            {job.company.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3 className="job-title">{job.title}</h3>
            <p className="company-name">{job.company}</p>
          </div>

        </div>

        <div className="job-meta">
          <span className="salary">{formatSalary(job.salary_from, job.salary_to)}</span>
          <span className="location">{job.location}</span>
          <span className="employment-type">{job.employment_type}</span>
          {job.is_remote_work ? <span className="remote-badge">Remote</span> : null}
        </div>

      </div>

      <div className="job-description">
        <p>{job.description.length > 120 ? 
          `${job.description.substring(0, 120)}...` : 
          job.description
        }</p>
      </div>

      <div className="job-card-footer">
        <span className="posted-date">Posted recently</span>
        <button className="apply-btn">Apply Now</button>
      </div>
      
    </div>
  );
};

export default JobCard;
