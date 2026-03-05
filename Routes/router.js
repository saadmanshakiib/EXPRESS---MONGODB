const express = require("express");
const { ok, view, createUser, searchUser, updateUser, deleteUser, getAllUser } = require("../Controllers/controller");

const router = express.Router();

router.get("/ok",ok);
router.get("/view",view);
router.get("/all",getAllUser)
router.post("/create",createUser);

router.get("/search/:id",searchUser);
router.put("/update/:id",updateUser);
router.delete("/delete/:id",deleteUser);


module.exports = router;