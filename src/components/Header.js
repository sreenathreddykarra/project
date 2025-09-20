import React from 'react';

function Header({signedIn,role,onSwitchRole,onSignInClick,onSignOut}){
  const handlePostJob=()=>{
    if (role!=='Recruiter')return alert('Only recruiters can post jobs');
    alert('Post a job functionality coming soon!');
  };

  return(
    <header className="header">
      <h1>JobHub</h1>
      <div className="header-actions">
        <button className="role-btn" onClick={onSwitchRole}>
          {role==='Job Seeker'?'Switch to Recruiter':'Switch to Job Seeker'}
        </button>
        {!signedIn?(
          <button className="btn-secondary" onClick={onSignInClick}>Sign In</button>
        ):(
          <button className="btn-secondary" onClick={onSignOut}>Sign Out</button>
        )}
        <button className="btn-primary" onClick={handlePostJob}>Post a Job</button>
      </div>
    </header>
  );
}

export default Header;