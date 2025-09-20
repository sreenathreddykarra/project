import React from 'react';

function JobFilters({filters,setFilters}) {
  const handleFilterChange=(e)=>{
    const { name, value }=e.target;
    setFilters(prev=>({...prev,[name]:value}));
  };

  const toggleExperience=(key)=>{
    setFilters(prev =>({
      ...prev,
      experience:{...prev.experience,[key]:!prev.experience[key] }
    }));
  };

  return(
    <>
      <input
        type="text"
        name="term"
        className="search-bar"
        placeholder="Search by title or company..."
        value={filters.term}
        onChange={handleFilterChange}
      />

      <input
        type="text"
        name="location"
        className="location-filter"
        placeholder="Filter by location..."
        value={filters.location}
        onChange={handleFilterChange}
      />

      <div className="experience-filters">
        {Object.keys(filters.experience).map(level => (
          <label key={level}>
            <input
              type="checkbox"
              checked={filters.experience[level]}
              onChange={() => toggleExperience(level)}
            />
            {level}
          </label>
        ))}
      </div>
      
    </>
  );
}

export default JobFilters;