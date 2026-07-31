const express =require("express");
const router =express.Router();

const classTeacher =require("../controllers/classTeacher");

router.post('/get_classTeacher',classTeacher.getclassTeacher); //working
router.post('/post_classTeacher',classTeacher.createclassTeacher); //working
router.post('/delete_classTeacher/:id',classTeacher.deleteclassTeacher); //working

module.exports = router;
