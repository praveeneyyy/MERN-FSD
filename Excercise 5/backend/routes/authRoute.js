const router=require("express").Router(),controller=require("../controller/authController"),{protect}=require("../middleware/authMiddleware");
router.post("/register",controller.register);
router.post("/login",controller.login);
router.get("/me",protect,controller.me);
router.post("/logout",protect,controller.logout);
module.exports=router;
