import React, { useEffect, useState } from "react";
import { FaBriefcase, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { getJobs, deleteJob, updateJob } from "../../api/jobApi";
import "./styles/Jobs.css";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    const data = await getJobs();
    setJobs(data);
  };

  const handleDelete = async (id) => {
    await deleteJob(id);
    loadJobs();
  };

  const handleEditSave = async () => {
    await updateJob(selectedJob.id, selectedJob);
    setEditMode(false);
    setSelectedJob(null);
    loadJobs();
  };

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <h2 className="jobs-title">Jobs</h2>
        <input
          className="jobs-search-input"
          type="text"
          placeholder="Search job..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="jobs-table-wrapper">
        <table className="jobs-table">
          <thead>
            <tr>
              <th>Job</th>
              <th>Location</th>
              <th>Experience</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredJobs.map((job) => (
              <tr key={job.id}>
                <td className="jobs-job-cell">
                  <FaBriefcase className="jobs-icon" />
                  {job.title}
                </td>
                <td>{job.location}</td>
                <td>{job.experience}</td>
                <td>
                  <span className={`jobs-status jobs-status-${job.status}`}>
                    {job.status}
                  </span>
                </td>
                <td className="jobs-actions">
                  <button
                    className="jobs-btn jobs-view-btn"
                    onClick={() => setSelectedJob(job)}
                  >
                    <FaEye />
                  </button>

                  <button
                    className="jobs-btn jobs-edit-btn"
                    onClick={() => {
                      setSelectedJob(job);
                      setEditMode(true);
                    }}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="jobs-btn jobs-delete-btn"
                    onClick={() => handleDelete(job.id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedJob && (
        <div className="jobs-modal">
          <div className="jobs-modal-content">
            <h3>{editMode ? "Edit Job" : "Job Details"}</h3>

            {editMode ? (
              <>
                <input
                  className="jobs-input"
                  value={selectedJob.title}
                  onChange={(e) =>
                    setSelectedJob({ ...selectedJob, title: e.target.value })
                  }
                />
                <button
                  className="jobs-save-btn"
                  onClick={handleEditSave}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <p><strong>Title:</strong> {selectedJob.title}</p>
                <p><strong>Location:</strong> {selectedJob.location}</p>
                <p><strong>Experience:</strong> {selectedJob.experience}</p>
              </>
            )}

            <button
              className="jobs-close-btn"
              onClick={() => {
                setSelectedJob(null);
                setEditMode(false);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Jobs;