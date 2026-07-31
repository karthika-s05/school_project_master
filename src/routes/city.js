const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const cityMasterControllers = require("../controllers/city");

router.post("/get_city", auth, cityMasterControllers.getCity); //working
router.post("/post_city", auth, cityMasterControllers.createCity);
router.post("/delete_city/:id", auth, cityMasterControllers.deleteCity); //working

module.exports = router;
