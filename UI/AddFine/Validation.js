import { VIOLATER_PHONE, VIOLATION, FINE_AMOUNT } from "./Constants";

export const validateViolationFields = (data) => {
  const errors = {};
  if (!data[VIOLATER_PHONE]) {
    errors[VIOLATER_PHONE] = "Violater's phone is required";
  }
  return errors;
};

export const validateAllViolationFields = (data) => {
  const errors = {};
  if (!data[VIOLATION]) {
    errors[VIOLATION] = "Violater is required";
  }
  if (!data[FINE_AMOUNT]) {
    errors[FINE_AMOUNT] = "Fine amount is required";
  }
  return errors;
};
