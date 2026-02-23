
import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.company} - {job.location}</p>
      <Link to={`/apply/${job.id}`}>View & Apply</Link>
    </div>
  );
}

export default JobCard;
