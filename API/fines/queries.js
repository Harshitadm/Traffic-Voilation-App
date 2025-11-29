const IS_USER_ADMIN = "SELECT * FROM users WHERE id=?";

const GET_ALL_FINES = `SELECT
                      f.id,
                      f.user_id,
                      f.fine_date,
                      f.location,
                      f.violation,
                      f.fine_amount,
                      f.due_date,
                      f.picture,
                      f.is_paid,
                      u1.email AS user_email,
                      u1.first_name AS user_first_name,
                      u1.last_name AS user_last_name,
                      u2.first_name AS officer_first_name,
                      u2.last_name AS officer_last_name
                      FROM fines f
                      JOIN users u1 ON u1.id=f.user_id
                      JOIN users u2 ON u2.id=f.officer_id;`;

const GET_ALL_FINES_BY_USER = `SELECT
                      f.id,
                      f.user_id,
                      f.fine_date,
                      f.location,
                      f.violation,
                      f.fine_amount,
                      f.due_date,
                      f.picture,
                      f.is_paid,
                      u1.first_name AS user_first_name,
                      u1.last_name AS user_last_name,
                      u2.first_name AS officer_first_name,
                      u2.last_name AS officer_last_name
                      FROM fines f
                      JOIN users u1 ON u1.id=f.user_id
                      JOIN users u2 ON u2.id=f.officer_id
                      WHERE f.user_id=?;`;

const GET_ALL_PAYMENTS = `SELECT
                          p.id,
                          p.status,
                          p.payment_date,
                          u.first_name,
                          u.last_name,
                          f.violation,
                          f.fine_amount,
                          f.fine_date
                          FROM payments p
                          JOIN fines f ON p.fine_id=f.id
                          JOIN users u ON u.id=f.user_id;`;

const GET_ALL_PAYMENTS_BY_USER = `SELECT
                                  p.id,
                                  p.status,
                                  p.payment_date,
                                  u.first_name,
                                  u.last_name,
                                  f.violation,
                                  f.fine_amount,
                                  f.fine_date
                                  FROM payments p
                                  JOIN fines f ON p.fine_id=f.id
                                  JOIN users u ON u.id=f.user_id
                                  WHERE u.id=?;`;

const ADD_FINE =
  "INSERT INTO fines (user_id, officer_id, fine_date, location, violation, fine_amount, due_date, picture) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

const UPDATE_FINE = "UPDATE fines SET is_paid=? WHERE id=?";

const INSERT_PAYMENT =
  "INSERT INTO payments (fine_id, status, payment_date) VALUES (?, ?, ?)";

const USER_EXISTS =
  "SELECT id, first_name, last_name, birth_date, email, phone FROM users WHERE id=?";

const GET_ALL_USERS = "SELECT email FROM users WHERE is_registered=?";

const UPDATE_DUE_DATE = "INSERT INTO config (due_date) values (?)";

const GET_DUE_DATE = "SELECT * FROM config ORDER BY id DESC LIMIT 1";

module.exports = {
  ADD_FINE,
  IS_USER_ADMIN,
  GET_ALL_FINES,
  GET_ALL_FINES_BY_USER,
  GET_ALL_PAYMENTS,
  GET_ALL_PAYMENTS_BY_USER,
  GET_ALL_USERS,
  UPDATE_FINE,
  INSERT_PAYMENT,
  USER_EXISTS,
  UPDATE_DUE_DATE,
  GET_DUE_DATE,
};
