import {
  FaFileAlt,
  FaUser,
  FaBriefcase,
  FaClipboardCheck,
  FaPlus,
} from "react-icons/fa";

export const getOverviewData = (section, setOpenForm) => {
  switch (section) {
    case "applications":
      return [
        {
          icon: FaFileAlt,
          title: "All Applications",
          description: "1 Total Applications",
        },
        {
          icon: FaClipboardCheck,
          title: "Applied",
          description: "1 Successfully Applied",
        },
        {
          icon: FaFileAlt,
          title: "Pending",
          description: "0 Awaiting Review",
        },
        {
          icon: FaClipboardCheck,
          title: "Interviews",
          description: "0 Scheduled",
        },
      ];

    case "users":
      return [
        {
          icon: FaUser,
          title: "All Users",
          description: "0 Registered Users",
        },
        {
          icon: FaUser,
          title: "Admins",
          description: "0 Admin Users",
        },
        {
          icon: FaUser,
          title: "Recruiters",
          description: "2 Active Recruiters",
        },
        {
          icon: FaUser,
          title: "Candidates",
          description: "0 Candidates",
        },
      ];

    case "interviews":
      return [
        {
          icon: FaClipboardCheck,
          title: "Scheduled",
          description: "0 Interviews Scheduled",
        },
        {
          icon: FaClipboardCheck,
          title: "Completed",
          description: "0 Completed Interviews",
        },
        {
          icon: FaClipboardCheck,
          title: "Selected",
          description: "0 Candidates Selected",
        },
        {
          icon: FaClipboardCheck,
          title: "Rejected",
          description: "0 Rejected",
        },
      ];

    case "jobs":
      return [
       
        {
          icon: FaBriefcase,
          title: "All Jobs",
          description: "0 Total Jobs",
        },
        {
          icon: FaBriefcase,
          title: "Open Jobs",
          description: "0 Active Jobs",
        },
        {
          icon: FaBriefcase,
          title: "Closed Jobs",
          description: "0 Closed Positions",
        },
        {
          icon: FaBriefcase,
          title: "Draft Jobs",
          description: "0 Drafts Pending",
        },
         {
          type: "action",
          icon: FaPlus,
          title: "Add Job",
          buttonText: "Create Job",
          description: "Post a new job opening",
          formType: "addJob",
        },
      ];

    default:
      return [];
  }
};