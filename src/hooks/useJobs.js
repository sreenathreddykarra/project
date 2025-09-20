import {useState,useEffect} from 'react';

export function useJobs(){
  const [jobs,setJobs]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);

  useEffect(()=>{
    async function fetchData(){
      try{
        setLoading(true);
        const res=await fetch('https://jsonfakery.com/jobs');
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data=await res.json();
        setJobs(data);
      }catch(err) {
        setError(err.message);
      }finally{
        setLoading(false);
      }
    }
    fetchData();
  },[]);

  return {jobs,setJobs,loading,error};
}