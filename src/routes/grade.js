const express = require("express");
const router = express.Router();

const grade = require("../controllers/grade");

router.post("/get_overAllGrade", grade.getoverAllGrade); //working
router.post("/get_overAllGradeByMark", grade.getoverAllGradeByMark); //working
router.post("/post_overAllGrade", grade.createoverAllGrade); //working
router.post("/delete_overAllGrade/:id", grade.deleteoverAllGrade); //working
router.post("/get_subjectWiseGrade", grade.getsubjectWiseGrade); //working
router.post("/get_subjectWiseGradeByMark", grade.getsubjectWiseGradeByMark); //working
router.post("/post_subjectWiseGrade", grade.createsubjectWiseGrade); //working
router.post("/delete_subjectWiseGrade/:id", grade.deletesubjectWiseGrade); //working

module.exports = router;
