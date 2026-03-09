import React, { useEffect, useState } from "react";
import "./styles/jobs.css";
import FormView from "../forms/FormView";
import { getJobs } from "../api/jobApi";

const Jobs = () => {

  const [jobs, setJobs] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [jobId, setJobId] = useState(null)

  // Fetch jobs from backend
  const fetchJobs = async () => {
    try {
      const data = await getJobs();
      setJobs(data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (

    <section className="jobs-section" id="jobs">

      {/* HEADER */}
      <div className="jobs-header">

        <h1 className="jobs-title">
          Open Positions
        </h1>

        <p className="jobs-subtitle">
          Explore available H1B job opportunities and apply directly through BeeData.
        </p>

      </div>



      {/* CARDS GRID */}
      <div className="jobs-cards-container">

        {jobs.length === 0 ? (

          <div className="jobs-empty-card">
            No jobs available
          </div>

        ) : (

          jobs.map((job) => (

            <div key={job.id} className="job-card">

              {/* CARD HEADER */}
              <div className="job-card-header">

                <h2 className="job-card-title">
                  {job.title}
                </h2>

                <span className="job-visa-badge">
                  {job.visa_type}
                </span>

              </div>


              {/* META */}
              <div className="job-card-meta">

                <span className="job-meta-item">
                  📍 {job.location}
                </span>

                <span className="job-meta-item">
                  💼 {job.experience}
                </span>

              </div>


              {/* DESCRIPTION */}
              <p className="job-card-description">
                {job.description}
              </p>


              {/* BUTTON */}
              <div className="job-card-footer">

                <button
                  className="job-apply-btn"
                  onClick={() => {
                    setOpenForm("applyJob")
                    setJobId(job.id)
                  }
                  }
                >
                  Apply Now
                </button>

              </div>

            </div>

          ))

        )}

      </div>


      {/* APPLY FORM */}
      <FormView
        openForm={openForm}
        setOpenForm={setOpenForm}
        refreshJobs={fetchJobs}
        jobId={jobId}
      />

    </section>

  );
};

export default Jobs;