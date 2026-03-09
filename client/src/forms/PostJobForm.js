import React, { useState } from "react";
import "./styles/PostJobForm.css";
import { createJob } from "../api/jobApi";
import Swal from "sweetalert2";

const PostJob = ({ onClose, onJobCreated, setOpenForm }) => {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    skills: "",
    experience: "",
    location: "",
    visa_type: "H1B",
    status: "Open",
    created_by: 1
  });

  const [isSubmitting, setIsSubmitting] = useState(false);


  // Handle input change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // Handle submit
  const handleSubmit = async (e) => {

    e.preventDefault();

    setIsSubmitting(true);

    try {

      // Call API
      const newJob = await createJob(formData);


      // Update jobs list instantly
      if (onJobCreated) {

        onJobCreated({
          ...formData,
          id: newJob.id
        });

      }


      // Success alert
      await Swal.fire({

        icon: "success",
        title: "Job Posted Successfully",
        text: "Your job has been published.",
        confirmButtonColor: "#1E63E9",
        confirmButtonText: "OK"

      });


      // Reset form
      setFormData({

        title: "",
        description: "",
        skills: "",
        experience: "",
        location: "",
        visa_type: "H1B",
        status: "Open",
        created_by: 1

      });


      // Close modal
      onClose();
      setOpenForm(null);


    } catch (error) {

      console.error(error);

      Swal.fire({

        icon: "error",
        title: "Error",
        text: "Failed to post job. Please try again.",
        confirmButtonColor: "#1E63E9"

      });

    }

    setIsSubmitting(false);

  };


  return (

    <div className="job-modal-overlay">

      <div className="job-modal-container">


        {/* HEADER */}
        <div className="job-modal-header">

          <h2 className="job-modal-title">

            Post New Job

          </h2>

          <button
            className="job-modal-close"
            onClick={onClose}
          >
            ✕

          </button>

        </div>



        {/* FORM */}
        <form
          className="job-form"
          onSubmit={handleSubmit}
        >


          {/* TITLE */}
          <input
            className="job-input"
            name="title"
            value={formData.title}
            placeholder="Job Title"
            onChange={handleChange}
            required
          />


          {/* DESCRIPTION */}
          <textarea
            className="job-textarea"
            name="description"
            value={formData.description}
            placeholder="Job Description"
            onChange={handleChange}
            required
          />


          {/* SKILLS */}
          <input
            className="job-input"
            name="skills"
            value={formData.skills}
            placeholder="Skills (React, Node)"
            onChange={handleChange}
          />


          {/* EXPERIENCE */}
          <input
            className="job-input"
            name="experience"
            value={formData.experience}
            placeholder="Experience (2+ Years)"
            onChange={handleChange}
          />


          {/* LOCATION */}
          <input
            className="job-input"
            name="location"
            value={formData.location}
            placeholder="Location"
            onChange={handleChange}
          />


          {/* VISA */}
          <select
            className="job-select"
            name="visa_type"
            value={formData.visa_type}
            onChange={handleChange}
          >

            <option value="H1B">H1B</option>
            <option value="OPT">OPT</option>
            <option value="L1">L1</option>

          </select>



          {/* BUTTON */}
          <button
            className="job-submit-btn"
            type="submit"
            disabled={isSubmitting}
          >

            {isSubmitting
              ? "Posting..."
              : "Post Job"}

          </button>


        </form>


      </div>

    </div>

  );

};

export default PostJob;