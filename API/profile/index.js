var express = require("express");
var router = express.Router();
var { error } = require("../response");
const { resetPassword } = require("./services");

router.post("/reset", async (req, res) => {
  try {
    const response = await resetPassword(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

module.exports = router;
