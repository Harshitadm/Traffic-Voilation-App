const REG_USER_EXISTS = "SELECT * FROM users WHERE id=?";

const UPDATE_USER_PASSWORD = `UPDATE users SET password=? WHERE id=?`;

const VERIFY_USER_PASSWORD = `SELECT * FROM users WHERE id=? AND password=?`;

module.exports = {
  REG_USER_EXISTS,
  UPDATE_USER_PASSWORD,
  VERIFY_USER_PASSWORD,
};
