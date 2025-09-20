import React from 'react';

const SearchBar=({searchTerm,onSearchChange})=>{
  return(
    <div style={{marginBottom:'20px',textAlign:'center'}}>
      <input
        type="text"
        placeholder="Search jobs, companies, locations..."
        value={searchTerm}
        onChange={(e)=>onSearchChange(e.target.value)}
        style={{
          padding:'12px',
          width:'400px',
          maxWidth:'100%',
          border:'2px solid #e2e8f0',
          borderRadius:'8px',
          fontSize:'16px',
        }}
      />
    </div>
    
  );
};

export default SearchBar;
