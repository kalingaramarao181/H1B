import axiosInstance from "./axiosInstance";

// Apply for Job
export const applyForJob = async (formData) => {
  const response = await axiosInstance.post(
    "/applications",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// Get All Applications
export const getApplications = async () => {
  const response = await axiosInstance.get("/applications");
  return response.data;
};
export const getResumeText = async (resumePath) => {
  const fileName = resumePath.split("/").pop(); // get only filename

  const res = await axiosInstance.get(
    `/applications/resume/${fileName}`
  );

  return res.data;
};