const con = require("../config/dbConfig");
module.exports = {
    getBloodGroup: async (id,administrationId,callback) => {
    const sql = `call GetBloodGroup(${id},${administrationId})`;
    con.query(sql, (err, bloodGroup) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, bloodGroup);
      }
    });
  },
  createBloodGroup: async (id,administrationId,bloodInfo, callback) => {
   const name =bloodInfo.name;
    const sql = `call InsertOrUpdateBloodGroup(${id},'${name}',${administrationId})`;
    con.query(sql, (err, bloodGroup) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, bloodGroup);
      }
    });
  }, 
  deleteBloodGroup: async (id,administrationId, callback) => {
  const sql = `call DeleteBloodGroup(${id},${administrationId})`;
    con.query(sql, (err, bloodGroup) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, bloodGroup);
      }
    });
  }, 

};
