const router = require("express").Router();
const controller = require("../controllers/jobController");

router.post("/", controller.createJob);
router.get("/", controller.getAllJobs);
router.get("/:id", controller.getJobById);
router.put("/:id", controller.updateJob);
router.delete("/:id", controller.deleteJob);

module.exports = router;