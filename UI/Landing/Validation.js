import {
  FIRST_NAME,
  EMAIL,
  PASSWORD,
  BIRTH_DATE,
  LAST_NAME,
  PHONE,
} from "./Constants";

export const validateRegisterFields = (data) => {
  const errors = {};
  if (!data[FIRST_NAME]) {
    errors[FIRST_NAME] = "First name is required";
  }
  if (!data[LAST_NAME]) {
    errors[LAST_NAME] = "Last name is required";
  }
  if (!data[EMAIL]) {
    errors[EMAIL] = "Email is required";
  }
  if (!data[PHONE]) {
    errors[PHONE] = "Phone number is required";
  }
  if (!data[PASSWORD]) {
    errors[PASSWORD] = "Password is required";
  } else if (data[PASSWORD]?.length < 6) {
    errors[PASSWORD] = "Minimum 6 characters";
  }
  if (!data[BIRTH_DATE]) {
    errors[BIRTH_DATE] = "Date of birth is required";
  }
  return errors;
};

export const validateLoginFields = (data) => {
  const errors = {};
  if (!data[PHONE]) {
    errors[PHONE] = "Phone number is required";
  }
  if (!data[PASSWORD]) {
    errors[PASSWORD] = "Password is required";
  }
  return errors;
};
