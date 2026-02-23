import { useEffect, useState } from "react";
import { jobs } from "../data/jobs";
import JobCard from "./JobCard";

function JobList() {
  const [jobData, setJobData] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setJobData(jobs);
    }, 1000);
  }, []);

  return (
    <div>
      {jobData.length === 0 ? (
        <p className="loading">Loading jobs...</p>
      ) : (
        jobData.map(job => <JobCard key={job.id} job={job} />)
      )}
    </div>
  );
}

export default JobList;
