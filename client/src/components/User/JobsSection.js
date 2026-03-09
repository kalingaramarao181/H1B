const JobsSection = () => {
  const jobs = [
    { title: "Frontend Developer", status: "Under Review" },
    { title: "React Engineer", status: "Interview Scheduled" }
  ];

  return (
    <div className="card">
      <h3>Your Applications</h3>
      {jobs.map((job, index) => (
        <div key={index} className="job-row">
          <span>{job.title}</span>
          <span className="badge">{job.status}</span>
        </div>
      ))}
    </div>
  );
};

export default JobsSection;