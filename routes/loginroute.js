const express  =  require("express")
const router = express.Router();
const loginuser =  require("../controllers/login")
router.post("/login",loginuser)

module.exports = router;