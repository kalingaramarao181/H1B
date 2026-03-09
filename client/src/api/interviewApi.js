import axiosInstance from "./axiosInstance";

export const createInterview = async (data) => {
  const res = await axiosInstance.post("/interviews", data);
  return res.data;
};

export const getInterviews = async () => {
  const res = await axiosInstance.get("/interviews");
  return res.data;
};

export const updateInterviewStatus = async (id, status) => {
  const res = await axiosInstance.put(`/interviews/${id}`, { status });
  return res.data;
};
export const deleteInterview = async (id) => {
  const res = await axiosInstance.delete(`/interview/${id}`);
  return res.data;
};