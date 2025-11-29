const moment = require("moment");
const { sqlQuery, smtp } = require("../config");
const { error, success, notFound } = require("../response");
const {
  IS_USER_ADMIN,
  GET_ALL_FINES,
  GET_ALL_FINES_BY_USER,
  ADD_FINE,
  GET_ALL_PAYMENTS,
  GET_ALL_PAYMENTS_BY_USER,
  UPDATE_FINE,
  INSERT_PAYMENT,
  USER_EXISTS,
  GET_ALL_USERS,
  UPDATE_DUE_DATE,
  GET_DUE_DATE,
} = require("./queries");

const getAllFines = async (id) => {
  const [userDetails] = await sqlQuery(IS_USER_ADMIN, [id]);
  if ((userDetails[0] && userDetails[0].is_admin) || userDetails[0].is_cop) {
    const [result] = await sqlQuery(GET_ALL_FINES);
    return success(result);
  } else {
    const [result] = await sqlQuery(GET_ALL_FINES_BY_USER, [id]);
    return success(result);
  }
};

const getDueDays = async () => {
  const [dueDate] = await sqlQuery(GET_DUE_DATE);
  let due_date = 30;
  if (dueDate.length) {
    const { due_date: cur_due } = dueDate[0];
    due_date = cur_due;
  }
  return success(due_date);
};

const addFine = async (data) => {
  const {
    user_id,
    officer_id,
    fine_date,
    location,
    violation,
    fine_amount,
    picture,
  } = data;
  const [dueDate] = await sqlQuery(GET_DUE_DATE);
  let due_date = moment().add(1, "month").format();
  if (dueDate.length) {
    const { due_date1 } = dueDate[0];
    due_date = moment().add(due_date1, "days").format();
  }
  const [result] = await sqlQuery(ADD_FINE, [
    user_id,
    officer_id,
    fine_date,
    location,
    violation,
    fine_amount,
    due_date,
    picture,
  ]);
  if (result.insertId) {
    sendNewFineMail(data);
    return success();
  } else {
    return error("Could not add fine");
  }
};

const getPayments = async (id) => {
  const [userDetails] = await sqlQuery(IS_USER_ADMIN, [id]);
  if (userDetails[0] && userDetails[0].is_admin) {
    const [result] = await sqlQuery(GET_ALL_PAYMENTS);
    return success(result);
  } else {
    const [result] = await sqlQuery(GET_ALL_PAYMENTS_BY_USER, [id]);
    return success(result);
  }
};

const makePayment = async (data) => {
  const { fine_id } = data;
  const minute = Number(moment().format("mm")) % 2;
  const is_paid = minute === 0;
  let result = await sqlQuery(UPDATE_FINE, [is_paid, fine_id]);
  const date = moment().format();
  result = await sqlQuery(INSERT_PAYMENT, [fine_id, is_paid, date]);
  if (is_paid) {
    return success();
  } else {
    return error("Transaction failed");
  }
};

const sendNewFineMail = async (data) => {
  const {
    user_id,
    officer_id,
    fine_date,
    due_date,
    location,
    violation,
    fine_amount,
  } = data;
  const [user] = await sqlQuery(USER_EXISTS, [user_id]);
  const [officer] = await sqlQuery(USER_EXISTS, [officer_id]);
  const { first_name, last_name, email } = user[0] || {};
  const { first_name: first_name_cop, last_name: last_name_cop } =
    officer[0] || {};
  const dueOn = moment(due_date).format("DD-MMM-YYYY");
  const finedOn = moment(fine_date).format("DD-MMM-YYYY");
  const html = `Hello ${first_name} ${last_name},<br/><br/>
    You were fined for a <b>violation (${violation?.trim()})</b> by officer ${first_name_cop} ${last_name_cop} at ${location} on ${finedOn}. Fined amount is <b>₹${fine_amount}</b> and the last date for payment is on <b>${dueOn}</b>. Please login or register using your phone number with Fine Management mobile application to pay your fines.<br/><br/>
    Thank You,<br/>
      Admin, Fine Management<br/><br/><br/>
    <b>NOTE - </b> This is an auto-generated email for testing purpose only. In any case, this does not relate to the Government of India and is supposed to be a personal academic project.
  `;
  smtp
    .sendMail({
      from: '"Fine Management" <hribgm2496@gmail.com>', // sender address
      to: email, // list of receivers
      subject: "Fined for violation", // Subject line
      html,
    })
    .then((res) => console.log(res))
    .catch((err) => console.log(err));
};

const sendNotification = async (data) => {
  const { message } = data;
  const [users] = await sqlQuery(GET_ALL_USERS, [true]);
  let emails = users.reduce((acc, val) => {
    if (val.email) {
      acc.push(val.email);
    }
    return acc;
  }, []);
  emails = emails.join(", ");
  smtp
    .sendMail({
      from: '"Fine Management" <hribgm2496@gmail.com>', // sender address
      to: emails, // list of receivers
      subject: "Fined for violation", // Subject line
      html: `
      Hello everyone!<br/>
      This is an email notification from the Fine Management mobile application. We have an announcement to make - <b>${message}</b>.
      <br/>
      Thank You,<br/>
      Admin, Fine Management<br/><br/><br/>
    <b>NOTE - </b> This is an auto-generated email for testing purpose only. In any case, this does not relate to the Government of India and is supposed to be a personal academic project.
      `,
    })
    .then((res) => console.log("Sent"))
    .catch((err) => console.log("Error - ", err));
  return success();
};

const sendMailReminder = async () => {
  const [result] = await sqlQuery(GET_ALL_FINES);
  const users = {};
  result.forEach((fine) => {
    const { is_paid, due_date, fine_amount, user_email, user_id } = fine;
    if (!is_paid) {
      if (users[user_email]) {
        const isBefore = moment(due_date).isBefore(users[user_email].due);
        const diff = moment(due_date).diff(users[user_email].due, "days");
        if (diff <= 40) {
          users[user_email] = {
            ...users[user_email],
            fine: Number(users[user_email].fine) + Number(fine_amount),
          };
          if (isBefore) {
            users[user_email] = {
              ...users[user_email],
              due: due_date,
              min: Number(fine_amount),
            };
          }
        }
      } else {
        users[user_email] = {
          id: user_id,
          fine: Number(fine_amount),
          due: due_date,
          min: Number(fine_amount),
        };
      }
    }
  });
  Object.keys(users).forEach(async (key) => {
    const { fine, due, min, id } = users[key];
    const [user] = await sqlQuery(USER_EXISTS, [id]);
    const { first_name, last_name } = user[0] || {};
    const past = moment().diff(due, "days") > 0;
    const html = `Hello ${first_name} ${last_name},<br/><br/>
    You have outstanding fine to be paid to the Traffic Authority for violation(s). The total pending fine amount is <b>₹${fine}</b>. Minimum amount you need to pay ${
      past ? "was" : "is"
    } <b>₹${min} by ${moment(due).format("DD-MMM-YYYY")}</b>
    <br/><br/>
    Thank You,<br/>
    Traffic Authority of India<br/><br/><br/>
    <b>NOTE - </b> This is an auto-generated email for testing purpose only. In any case, this does not relate to the Government of India and is supposed to be a personal academic project.
  `;
    smtp
      .sendMail({
        from: '"Fine Management" <hribgm2496@gmail.com>', // sender address
        to: key, // list of receivers
        subject: "Pending Fines", // Subject line
        html,
      })
      .then((res) => console.log("Sent"))
      .catch((err) => console.log("Error - ", err));
  });
  return success(users);
};

const setDueDate = async (date) => {
  await sqlQuery(UPDATE_DUE_DATE, [date]);
  return success();
};

module.exports = {
  addFine,
  getAllFines,
  getPayments,
  makePayment,
  sendMailReminder,
  sendNotification,
  setDueDate,
  getDueDays,
};
