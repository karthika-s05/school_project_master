const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const nationalityController = require("../controllers/nationality");

router.get("/get_nationality/:id", auth, nationalityController.getNationality); //working
router.post("/post_nationality", auth, nationalityController.createNationality); //working
router.post(
  "/delete_nationality/:id", auth,
  nationalityController.deleteNationality
); //working

module.exports = router;
