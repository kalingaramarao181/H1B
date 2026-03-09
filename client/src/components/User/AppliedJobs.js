import "./styles/JobsSection.css";

const AppliedJobs = () => {
  const jobs = [
    { id: 1, title: "Frontend Developer", status: "Shortlisted" },
    { id: 2, title: "React Engineer", status: "Under Review" }
  ];

  return (
    <div className="jobs-card">
      <h3>Jobs Applied</h3>
      {jobs.map(job => (
        <div key={job.id} className="job-row">
          <span>{job.title}</span>
          <span className="status-badge">{job.status}</span>
        </div>
      ))}
    </div>
  );
};

export default AppliedJobs;