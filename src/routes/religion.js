const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const religionController = require("../controllers/religion");

router.get("/get_religion/:id", auth, religionController.getReligion); //working
router.post("/post_religion", auth, religionController.createReligion);
router.post("/delete_religion/:id", auth, religionController.deleteReligion);
router.post("/get_qualification", auth, religionController.getQualification);

module.exports = router;