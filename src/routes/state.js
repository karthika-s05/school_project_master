const express = require("express");
const router = express.Router();

const stateMasterControllers = require("../controllers/state");

router.post('/get_state', stateMasterControllers.getState); //working
router.post('/post_state', stateMasterControllers.createState);
router.post('/delete_state/:id', stateMasterControllers.deleteState);

module.exports = router;
