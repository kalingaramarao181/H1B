import React, { useEffect, useState } from "react";
import { FaCalendarCheck, FaEye, FaTrash } from "react-icons/fa";
import { getInterviews, deleteInterview } from "../../api/interviewApi";
import "./styles/Interviews.css";

const Interviews = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    loadInterviews();
  }, []);

  const loadInterviews = async () => {
    try {
      const data = await getInterviews();
      setInterviews(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    await deleteInterview(id);
    loadInterviews();
  };

  const filteredData = interviews.filter((item) => {
    const matchesSearch =
      item.candidate_name.toLowerCase().includes(search.toLowerCase()) ||
      item.job_title.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="interviews-container">
      <div className="interviews-header">
        <h2>Interviews</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search candidate..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Accepted">Accepted</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="interviews-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Position</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="candidate-cell">
                      <FaCalendarCheck className="calendar-icon" />
                      {item.candidate_name}
                    </div>
                  </td>
                  <td>{item.job_title}</td>
                  <td>{item.interview_date}</td>
                  <td>{item.interview_time}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button className="action view">
                      <FaEye />
                    </button>
                    <button
                      className="action delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-data">
                  No interviews found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Interviews;