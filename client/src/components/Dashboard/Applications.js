import React, { useEffect, useState } from "react";
import { FaUserTie } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getApplications } from "../../api/applicationApi";
import "./styles/Applications.css";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate(); // ✅ navigation hook

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getApplications();
      setApplications(data);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  const handleRowClick = (app) => {
    navigate(`/application/${app.id}`, { state: app }); // ✅ pass full app object
  };

  const filteredData = applications.filter(
    (app) =>
      app.candidate_name.toLowerCase().includes(search.toLowerCase()) ||
      app.job_title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="applications-container">
      <div className="applications-header">
        <h2>Applications</h2>

        <input
          type="text"
          placeholder="Search candidate..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrapper">
        <table className="applications-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Position</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((app) => (
                <tr
                  key={app.id}
                  className="clickable-row"
                  onClick={() => handleRowClick(app)} // ✅ row click
                >
                  <td>
                    <div className="candidate-cell">
                      <FaUserTie className="user-icon" />
                      {app.candidate_name}
                    </div>
                  </td>
                  <td>{app.job_title}</td>
                  <td>{app.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="no-data">
                  No applications found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Applications;