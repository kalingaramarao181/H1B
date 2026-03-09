import axiosInstance from "./axiosInstance";

// Create Job
export const createJob = async (jobData) => {
  try {
    const res = await axiosInstance.post("/jobs", jobData);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// Get All Jobs
export const getJobs = async () => {
  const res = await axiosInstance.get("/jobs");
  return res.data;
};

// Delete Job
export const deleteJob = async (id) => {
  const res = await axiosInstance.delete(`/jobs/${id}`);
  return res.data;
};

// Update Job
export const updateJob = async (id, data) => {
  const res = await axiosInstance.put(`/jobs/${id}`, data);
  return res.data;
};