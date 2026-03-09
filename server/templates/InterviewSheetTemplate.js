const formatDate = (dateString) => {
  if (!dateString) return "N/A";

  const options = { day: "2-digit", month: "long", year: "numeric" };
  return new Date(dateString).toLocaleDateString("en-GB", options);
};

const formatTime = (timeString) => {
  if (!timeString) return "N/A";

  const [hour, minute] = timeString.split(":");
  const date = new Date();
  date.setHours(hour, minute);

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

exports.generateInterviewSheetHTML = ({
  candidate_name = "Candidate",
  job_title = "Software Engineer",
  interview_date,
  interview_time,
  meeting_link = "#",
}) => {

  const formattedDate = formatDate(interview_date);
  const formattedTime = formatTime(interview_time);

  return `
  <div style="font-family: Arial, sans-serif; background:#f4f6f9; margin:0; padding:40px;">
    <div style="max-width:700px; background:#ffffff; padding:40px; margin:auto; border-radius:8px; box-shadow:0 4px 15px rgba(0,0,0,0.08);">

      <h2 style="color:#1e3a8a; margin-top:0;">
        Interview Confirmation – ${job_title}
      </h2>

      <p>Dear ${candidate_name},</p>

      <p>
        Greetings from GlobalTech Solutions Pvt Ltd. We are pleased to inform you that after reviewing your profile and recent interaction, we would like to move forward with your application for the position of ${job_title}. Your background and professional experience align with our current hiring requirements, and we are interested in discussing your role in greater detail.
      </p>

      <p>
        Your interview has been scheduled for <strong>${formattedDate} at ${formattedTime}</strong>. 
        The discussion will be conducted online via video conference, where our team will connect with you to further understand your experience and suitability for the role.
      </p>

      <p>
        You can join the interview directly using the following link:
      </p>

      <p>
        <a href="${meeting_link}" style="color:#1e3a8a; font-weight:bold; text-decoration:none;">
          ${meeting_link}
        </a>
      </p>

      <p>
        Kindly ensure that you are available at least ten minutes before the scheduled time and that your system is ready with a stable internet connection. If you require any clarification regarding the interview process or need to reschedule, please feel free to reply to this email.
      </p>

      <p>
        We look forward to speaking with you and wish you the very best for your upcoming discussion.
      </p>

      <br/>

      <p>
        Warm Regards,<br/>
        Beedata Technologies
      </p>

    </div>
  </div>
  `;
};