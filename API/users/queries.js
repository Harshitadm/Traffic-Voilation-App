const INSERT_USER =
  "INSERT INTO users (first_name, last_name, birth_date, phone, is_cop) VALUES (?, ?, ?, ?, ?);";

const REGISTER_USER =
  "UPDATE users SET password=?, is_registered=?, email=? WHERE id=?";

const USER_EXISTS =
  "SELECT id, first_name, last_name, birth_date, email, phone, is_registered, aadhar, pan, driving_license FROM users WHERE phone=?";

const REG_USER_EXISTS = "SELECT * FROM users WHERE id=?";

const LOGIN_USER =
  "SELECT id, first_name, last_name, birth_date, email, phone, is_registered, aadhar, pan, driving_license, is_cop, is_admin FROM users WHERE phone=? AND password=?";

const GET_USER_DETAILS = `SELECT u.id AS id, u.name, u.email, u.address, u.birth_date AS birthDate, u.picture,
                          l.latitude, l.longitude, l.location_name AS locationName,
                          e.message AS emergencyMessage,
                          s.play_alert AS playAlert, s.location_interval AS locationInterval, s.alert_sound_limit AS alertSoundLimit
                          FROM users u
                          JOIN location l ON l.user_id=u.id
                          JOIN settings s ON s.user_id=u.id
                          JOIN emergency_message e ON e.user_id=u.id
                          WHERE u.id=?;`;

VALIDATE_NAME =
  "SELECT * FROM users WHERE first_name=? AND last_name=? AND phone=?";

VALIDATE_BIRTH_DATE = "SELECT * FROM users WHERE birth_date=? AND phone=?";

const UPDATE_USER_DETAILS = `UPDATE users SET name=?, email=?, address=?, birth_date=? WHERE id=?`;

const UPDATE_USER_PICTURE = `UPDATE users SET picture=? WHERE id=?`;

const UPDATE_USER_PASSWORD = `UPDATE users SET password=? WHERE id=?`;

const VERIFY_USER_PASSWORD = `SELECT * FROM users WHERE id=? AND password=?`;

const UPDATE_AADHAR = "UPDATE users SET aadhar=? WHERE id=?";

const UPDATE_PAN = "UPDATE users SET pan=? WHERE id=?";

const UPDATE_DRIVING_LICENSE = "UPDATE users SET driving_license=? WHERE id=?";

module.exports = {
  INSERT_USER,
  LOGIN_USER,
  USER_EXISTS,
  REG_USER_EXISTS,
  GET_USER_DETAILS,
  UPDATE_USER_DETAILS,
  UPDATE_USER_PICTURE,
  UPDATE_USER_PASSWORD,
  VERIFY_USER_PASSWORD,
  VALIDATE_NAME,
  VALIDATE_BIRTH_DATE,
  REGISTER_USER,
  UPDATE_AADHAR,
  UPDATE_PAN,
  UPDATE_DRIVING_LICENSE,
};
