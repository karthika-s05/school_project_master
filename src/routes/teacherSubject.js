const express = require("express");
const router = express.Router();

const teacherSubject = require("../controllers/teacherSubject");

router.post("/get_teacherSubject", teacherSubject.getteacherSubject);
router.post("/post_teacherSubject", teacherSubject.createteacherSubject);
router.post("/delete_teacherSubject/:id", teacherSubject.deleteteacherSubject);

module.exports = router;
