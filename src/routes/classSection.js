const express = require("express");
const router = express.Router();

const classSectionController = require("../controllers/classSection");
//routing for class
router.get("/get_class/:id", classSectionController.getClass); //working
router.post("/post_class", classSectionController.createClass); //working
router.post("/delete_class/:id", classSectionController.deleteClass); //working
router.post("/updateAgeLimit",classSectionController.updateAgeLimit)
router.post("/checkDateValidation",classSectionController.checkDateValidation)

//routing for section
router.get("/get_section", classSectionController.getSection);
router.get("/get_section/:id", classSectionController.getSection);
router.post("/post_section", classSectionController.createSection);
router.post("/deletesection/:id", classSectionController.deleteSection);

//routing for classSectionMapping
router.get(
  "/get_classSectionMap/:id",
  classSectionController.getclassSectionMap
);
router.post(
  "/post_classSectionMap",
  classSectionController.createclassSectionMap
);
router.post(
  "/delete_classSectionMap/:id",
  classSectionController.deleteclassSectionMap
);

//registration drop down
router.post("/get_classList", classSectionController.classList);
router.post("/get_sectionList", classSectionController.sectionList);
router.post("/get_memberCheck", classSectionController.memberCheck);

module.exports = router;
