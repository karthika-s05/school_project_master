const express = require("express");
const router = express.Router();

const communityController = require("../controllers/community");

router.get("/get_community/:id", communityController.getCommunity); //working
router.post("/post_community", communityController.createCommunity); //working
router.post("/delete_community/:id", communityController.deleteCommunity); //working

module.exports = router;
