import "./styles/JobsSection.css";

const RecommendedJobs = () => {
  const jobs = [
    { id: 1, title: "Full Stack Developer", location: "Texas" },
    { id: 2, title: "Node.js Developer", location: "California" }
  ];

  return (
    <div className="jobs-card">
      <h3>Recommended Jobs</h3>
      {jobs.map(job => (
        <div key={job.id} className="job-row">
          <div>
            <strong>{job.title}</strong>
            <p>{job.location}</p>
          </div>
          <button className="apply-btn">Apply</button>
        </div>
      ))}
    </div>
  );
};

export default RecommendedJobs;