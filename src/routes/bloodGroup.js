const express =require("express");
const router =express.Router();

const bloodGroupControllers =require("../controllers/bloodGroup");

router.get('/get_bloodGroup/:id',bloodGroupControllers.getBloodGroup); //working
router.post('/post_bloodGroup',bloodGroupControllers.createBloodGroup); //working
router.post('/delete_bloodGroup/:id',bloodGroupControllers.deleteBloodGroup); //working
                                                                              
module.exports = router;
