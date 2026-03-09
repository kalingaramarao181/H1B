const router = require("express").Router();
const controller = require("../controllers/interviewController");

router.post("/", controller.createInterview);
router.get("/", controller.getInterviews);
router.put("/:id", controller.updateInterviewStatus);
router.delete("/:id", controller.deleteInterview);   // ✅ ADD THIS

module.exports = router;