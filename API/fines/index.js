var express = require("express");
var router = express.Router();
var { error } = require("../response");
const {
  addFine,
  getAllFines,
  makePayment,
  getPayments,
  sendMailReminder,
  sendNotification,
  setDueDate,
  getDueDays,
} = require("./services");

router.get("/", async (req, res) => {
  const { id } = req.query;
  try {
    const response = await getAllFines(id);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.post("/", async (req, res) => {
  try {
    const response = await addFine(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.post("/pay", async (req, res) => {
  try {
    const response = await makePayment(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.get("/pay", async (req, res) => {
  const { id } = req.query;
  try {
    const response = await getPayments(id);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.post("/notify", async (req, res) => {
  try {
    const response = await sendNotification(req.body);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.get("/reminder", async (req, res) => {
  try {
    const response = await sendMailReminder();
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.get("/get-due-days", async (req, res) => {
  try {
    const response = await getDueDays();
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

router.get("/set-due-days", async (req, res) => {
  const { date } = req.query;
  try {
    const response = await setDueDate(date);
    res.json(response);
  } catch (e) {
    console.log(e);
    res.json(error());
  }
});

module.exports = router;

// router.put("/", async (req, res) => {
//   try {
//     const response = await addUser(req.body);
//     res.json(response);
//   } catch (e) {
//     console.log(e);
//     res.json(error());
//   }
// });

// router.get("/payments", async (req, res) => {
//     try {
//       const { id } = req.query;
//     const response = await getPayments(id);
//     res.json(response);
//   } catch (e) {
//     console.log(e);
//     res.json(error());
//   }
// });
