import { useParams } from "react-router-dom";
import { jobs } from "../data/jobs";
import ApplicationForm from "../components/ApplicationForm";

function Apply() {
  const { id } = useParams();
  const job = jobs.find(j => j.id === Number(id));

  return (
    <div>
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <ApplicationForm />
    </div>
  );
}

export default Apply;
