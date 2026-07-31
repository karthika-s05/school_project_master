const con = require("../config/dbConfig");

module.exports = {
  getoverAllGrade: async (id, administrationId, callback) => {
    const sql = `CALL sp_getOverALLgrade(${id},${administrationId})`;
    console.log(sql);
    con.query(sql, (err, grade) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, grade);
      }
    });
  },
  getoverAllGradeByMark: async (mark, administrationId, callback) => {
    const sql = `CALL sp_getOverALLgradeByMark(${mark},${administrationId})`;
    con.query(sql, (err, grade) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, grade);
      }
    });
  },
  createoverAllGrade: async (
    id,
    mark,
    gradeName,
    gradeDescription,
    remark,
    userName,
    administrationId,
    callback
  ) => {
    const sql = `call sp_insertUpdateOverAllGrade(${id},${mark},"${gradeName}","${gradeDescription}","${remark}","${userName}",${administrationId})`;
    con.query(sql, (err, data) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, data);
      }
    });
  },
  deleteoverAllGrade: async (id, administrationId, callback) => {
    const sql = `call sp_deleteOverAllGrade(${id},${administrationId})`;
    con.query(sql, (err, data) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, data);
      }
    });
  },
  getsubjectWiseGrade: async (id, administrationId, callback) => {
    const sql = `CALL sp_getsubjectWiseGrade(${id},${administrationId})`;
    con.query(sql, (err, grade) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, grade);
      }
    });
  },
  getsubjectWiseGradeByMark: async (mark, administrationId, callback) => {
    const sql = `CALL sp_getsubjectWiseGradeByMark(${mark},${administrationId})`;
    con.query(sql, (err, grade) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, grade);
      }
    });
  },
  createsubjectWiseGrade: async (
    id,
    mark,
    gradeName,
    gradeDescription,
    remark,
    userName,
    administrationId,
    callback
  ) => {
    const sql = `call sp_insertUpdatesubjectWiseGrade(${id},${mark},"${gradeName}","${gradeDescription}","${remark}","${userName}",${administrationId})`;
    console.log(sql);
    con.query(sql, (err, data) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, data);
      }
    });
  },
  deletesubjectWiseGrade: async (id, administrationId, callback) => {
    const sql = `call sp_deletesubjectWiseGrade(${id},${administrationId})`;
    con.query(sql, (err, data) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, data);
      }
    });
  },
};
