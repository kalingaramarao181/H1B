import React from "react";
import "./styles/index.css";
import ApplyJobForm from "./ApplyJobForm";
import InterviewScheduleForm from "./InterviewScheduleForm";
import AuthForm from "./AuthForm";
import PostJob from "./PostJobForm";

const FormView = ({ openForm, setOpenForm, jobId, onLoginSuccess, messageDetails }) => {
  const closePopup = () => setOpenForm(null);
  console.log(openForm);


  const renderForms = () => {
    switch (openForm) {
      case "applyJob":
        return <ApplyJobForm closePopup={closePopup} setOpenForm={setOpenForm}  jobId={jobId} />;
        case "interviewSchedule":
        return <InterviewScheduleForm closePopup={closePopup} setOpenForm={setOpenForm}/>;
        case "AuthForm":
        return <AuthForm closePopup={closePopup} setOpenForm={setOpenForm}/>;
        case "addJob":
        return <PostJob closePopup={closePopup} setOpenForm={setOpenForm}/>;
      default:
        return null;
    }
  };

  return (
    <>
      {openForm && (
        <div className="login-popup-overlay">
          <div className="login-popup">
            <div className="tf-form-popup-header">
              <button className="close-btn" onClick={closePopup}>
                X
              </button>
            </div>
            {renderForms()}
          </div>
        </div>
      )}
    </>
  );
};

export default FormView;
