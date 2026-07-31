const con = require("../config/dbConfig");
module.exports = {
  getReligion: async (id, administrationId, callback) => {
    const sql = `call GetReligion(${id},${administrationId})`;
    con.query(sql, (err, Religion) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, Religion);
      }
    });
  },
  createReligion: async (id, religion,administrationId, callback) => {
    const sql = `call InsertOrUpdateReligion(${id},'${religion}',${administrationId})`;
    con.query(sql, (err, Religion) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, Religion);
      }
    });
  },
  deleteReligion: async (id, administrationId, callback) => {
    const sql = `call DeleteReligion(${id},${administrationId})`;
    con.query(sql, (err, Religion) => {
      console.log(sql);
      if (err) {
        callback(err, null);
      } else {
        callback(null, Religion);
      }
    });
  },
};
