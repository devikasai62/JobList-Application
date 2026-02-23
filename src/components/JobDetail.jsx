import { Link, useParams } from "react-router-dom";
import { jobs } from "../data/jobs";

function JobDetail() {
  const { id } = useParams();

  // Find selected job
  const job = jobs.find(job => job.id === Number(id));

  // Safety check
  if (!job) {
    return <p>Job not found</p>;
  }

  return (
    <div>
      <h2>{job.title}</h2>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p>{job.description}</p>

      <Link to={`/apply/${job.id}`}>
        <button>Apply Now</button>
      </Link>
    </div>
  );
}

export default JobDetail;
