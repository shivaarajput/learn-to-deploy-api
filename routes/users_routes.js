const express = require("express");
const router = express.Router();
const usersControllers = require("../controllers/users_controllers");
const validationScheme = require("../middleware/validationscheme");
const verifyToken = require("../middleware/verifyToken");

router.route("/").get(verifyToken, usersControllers.getAllUsers); //Get all users

router
  .route("/register")
  .post(usersControllers.register);

router.route("/login").post(usersControllers.login);

// .post( validationScheme() ,usersControllers.create_user); //Create a new user

// router.route("/:userId")
// .get(usersControllers.get_single_user)                  //Get single user
// .patch( usersControllers.update_user)                   //Update a user
// .delete( usersControllers.delete_user);                 //Delete a user

module.exports = router;
