const con = require("../config/dbConfig");

const queryAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    con.query(sql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });

/** First row of a MySQL CALL result set, if present. */
const firstRow = (result) => {
  if (!result) return null;
  const set = Array.isArray(result[0]) ? result[0] : result;
  return Array.isArray(set) && set.length ? set[0] : null;
};

const isSpFailure = (row) => {
  if (!row || typeof row !== "object") return false;
  const success = String(row.Success ?? row.success ?? row.status ?? "").toLowerCase();
  if (!success) return false;
  return success !== "success" && success !== "ok" && success !== "1";
};

const spMessage = (row, fallback) =>
  row?.Message ||
  row?.message ||
  row?.msg ||
  row?.result ||
  fallback;

module.exports = {
  getNationality: async (id, administrationId, callback) => {
    try {
      const result = await queryAsync(`CALL GetNationality(?, ?)`, [
        Number(id) || 0,
        Number(administrationId),
      ]);
      callback(null, result);
    } catch (err) {
      callback(err, null);
    }
  },

  /**
   * SP signature: InsertOrUpdateNationality(id, code, name, administrationId)
   */
  createNationality: async (id, code, name, administrationId, callback) => {
    console.log("id", id);
    console.log("code", code);
    console.log("name", name);
    console.log("administrationId", administrationId);
    try {
      const result = await queryAsync(
        `CALL InsertOrUpdateNationality(?, ?, ?, ?)`,
        [Number(id) || 0, String(code || ""), String(name || ""), Number(administrationId)]
      );
      const row = firstRow(result);
      if (isSpFailure(row)) {
        const err = new Error(spMessage(row, "Name or code already exists."));
        err.sqlMessage = err.message;
        callback(err, null);
        return;
      }
      callback(null, result);
    } catch (err) {
      console.log(err);
      callback(err, null);
    }
  },

  deleteNationality: async (id, administrationId, callback) => {
    try {
      const result = await queryAsync(`CALL DeleteNationality(?, ?)`, [
        String(id),
        Number(administrationId),
      ]);
      const row = firstRow(result);
      if (isSpFailure(row)) {
        const err = new Error(
          spMessage(row, "Nationality could not be deleted.")
        );
        err.sqlMessage = err.message;
        callback(err, null);
        return;
      }
      callback(null, result);
    } catch (err) {
      callback(err, null);
    }
  },
};
