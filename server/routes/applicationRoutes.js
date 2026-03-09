const router = require("express").Router();
const controller = require("../controllers/applicationController");
const upload = require("../middlewares/upload");

router.post("/", upload.single("file"), controller.applyJob);
router.get("/", controller.getAllApplications);

router.get("/resume/:file", controller.getResumeText); // ✅ ADDED

module.exports = router;