var express = require("express");
var router = express.Router();
var { error } = require("../response");
const {
  addUser,
  registerUser,
  loginUser,
  updateDetails,
  getUserDetails,
  updateDocument,
} = require("./services");

router.post("/add", async (req, res) => {
  try {
    const response = await addUser(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.post("/register", async (req, res) => {
  try {
    const response = await registerUser(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.post("/login", async (req, res) => {
  try {
    const response = await loginUser(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.get("/get-user", async (req, res) => {
  try {
    const { phone } = req.query;
    const response = await getUserDetails(phone);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.put("/details", async (req, res) => {
  try {
    const response = await updateDetails(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.post("/document", async (req, res) => {
  try {
    const response = await updateDocument(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

module.exports = router;
