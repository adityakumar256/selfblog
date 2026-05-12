const express = require("express");
const router = express.Router();

const {
  create,
  allblog,
 
} = require("../controller/blog");


router.post("/create", create);

// Update Blog Name
router.get("/allblog", allblog);



module.exports = router;