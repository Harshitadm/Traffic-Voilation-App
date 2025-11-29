const validateRegisterFields = (data = {}) => {
  const { first_name, last_name, birth_date, email, password, phone } = data;
  const errors = {};
  if (!first_name) {
    errors.first_name = "First name is required";
  }
  if (!last_name) {
    errors.last_name = "Last name is required";
  }
  if (!birth_date) {
    errors.birth_date = "Birth date number is required";
  }
  if (!email) {
    errors.email = "Email is required";
  }
  if (!phone) {
    errors.phone = "Phone number is required";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
};

module.exports = { validateRegisterFields };
