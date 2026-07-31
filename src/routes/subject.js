const express = require("express");
const router = express.Router();

const subjectControllers = require("../controllers/subject");
const upload = require("../middleware/subjectUpload");

router.get("/get_subject/:id", subjectControllers.getSubject); //working
router.post(
  "/post_subject",
  upload.single("photoUrl"),
  subjectControllers.createSubject
);
router.post("/post_subjects", subjectControllers.createSubjects); //working
router.post("/delete_subject/:id", subjectControllers.deleteSubject); //working

module.exports = router;
