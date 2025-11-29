const moment = require("moment");
const { sqlQuery } = require("../config");
const { error, success, notFound } = require("../response");
const {
  LOGIN_USER,
  USER_EXISTS,
  REG_USER_EXISTS,
  UPDATE_USER_DETAILS,
  VALIDATE_NAME,
  VALIDATE_BIRTH_DATE,
  REGISTER_USER,
  INSERT_USER,
  UPDATE_AADHAR,
  UPDATE_PAN,
  UPDATE_DRIVING_LICENSE,
} = require("./queries");
const { validateRegisterFields } = require("./validator");

const addUser = async (data) => {
  const { first_name, last_name, birth_date, phone, is_cop } = data;
  const [userExists] = await sqlQuery(USER_EXISTS, [phone]);
  if (userExists.length) {
    return error("Phone number already registered");
  }
  if (first_name && last_name && birth_date && phone) {
    const [result] = await sqlQuery(INSERT_USER, [
      first_name,
      last_name,
      moment(birth_date).format(),
      phone,
      is_cop,
    ]);
    if (result.insertId) {
      return success();
    } else {
      return error("Could not insert");
    }
  } else {
    return error("Missing fields");
  }
};

const registerUser = async (data) => {
  const { first_name, last_name, birth_date, email, password, phone } = data;
  const errors = validateRegisterFields(data);
  const [firstError = null] = Object.values(errors);
  if (firstError) {
    return error(firstError);
  } else {
    const [userExists] = await sqlQuery(USER_EXISTS, [phone]);
    if (userExists.length) {
      const {
        id,
        is_registered,
        birth_date: existing_birth_date,
      } = userExists[0];
      if (is_registered) {
        return error("User already registered");
      } else {
        const [validateName] = await sqlQuery(VALIDATE_NAME, [
          first_name,
          last_name,
          phone,
        ]);
        const nameMatch = validateName.length;
        const birthDateMatch = moment(existing_birth_date).isSame(
          birth_date,
          "date"
        );
        if (nameMatch === 0) {
          return error("Name does not match");
        }
        console.log(existing_birth_date, birth_date);
        if (!birthDateMatch) {
          return error("Birth date does not match");
        }
        const [result] = await sqlQuery(REGISTER_USER, [
          password,
          true,
          email,
          id,
        ]);
        if (result.affectedRows) {
          return success();
        }
        return error("Please try again later");
      }
    }
    return notFound("Phone number not found");
  }
};

const loginUser = async (data) => {
  const { phone, password } = data;
  const [userExists] = await sqlQuery(USER_EXISTS, [phone]);
  if (!userExists.length) {
    return notFound("User not found");
  }
  const { is_registered } = userExists[0];
  if (is_registered) {
    const [result] = await sqlQuery(LOGIN_USER, [phone, password]);
    if (result.length) {
      return success(result[0]);
    } else {
      return notFound("Incorrect password");
    }
  } else {
    return notFound("User not registered");
  }
};

const updateDetails = async (data) => {
  const { id, name, email, address, birthDate } = data;
  const [userExists] = await sqlQuery(REG_USER_EXISTS, [id]);
  if (!userExists.length) {
    return notFound("User not found");
  }
  await sqlQuery(UPDATE_USER_DETAILS, [
    name,
    email,
    address,
    birthDate ? birthDate.text : null,
    id,
  ]);
  return success();
};

const getUserDetails = async (phone) => {
  const [result] = await sqlQuery(USER_EXISTS, [phone]);
  if (result.length) {
    return success(result[0]);
  } else {
    return notFound("Phone number not found");
  }
};

const updateDocument = async (data) => {
  const { id, name, document } = data;
  if (name === "aadhar") {
    await sqlQuery(UPDATE_AADHAR, [document, id]);
  } else if (name === "pan") {
    await sqlQuery(UPDATE_PAN, [document, id]);
  } else if (name === "dl") {
    await sqlQuery(UPDATE_DRIVING_LICENSE, [document, id]);
  } else {
    return error("Invalid document");
  }
  return success();
};

module.exports = {
  addUser,
  getUserDetails,
  loginUser,
  registerUser,
  updateDetails,
  updateDocument,
};
