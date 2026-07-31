const con = require("../config/dbConfig");
module.exports = {
  getSubject: async (id,administrationId, callback) => {
    const sql = `call GetSubject(${id},${administrationId})`;
    con.query(sql, (err, Subject) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, Subject);
      }
    });
  },
  createSubject: async (id, subjectInfo,administrationId,photoUrl, callback) => {
    const code = subjectInfo.code;
    const name = subjectInfo.name;
    const sql = `call InsertOrUpdateSubject(${id},'${code}','${name}','${photoUrl}',${administrationId})`;
    con.query(sql, (err, Subject) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, Subject);
      }
    });
  },
  deleteSubject: async (id, administrationId, callback) => {
    const sql = `call DeleteSubject(${id},${administrationId})`;
    con.query(sql, (err, Subject) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, Subject);
      }
    });
  },
};
