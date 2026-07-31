const con = require("../config/dbConfig");
module.exports = {
  getState: async (id,nationId,administrationId, callback) => {
    const sql = `call GetState(${id},${nationId},${administrationId})`;
    con.query(sql, (err, state) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, state);
      }
    });
  },
  createState: async (id,nationId,code, name,administrationId,callback) => {
console.log(id,nationId,code, name,administrationId)
    const sql = `call InsertOrUpdateState(${id},${nationId},'${code}','${name}',${administrationId})`;
    con.query(sql, (err, state) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, state);
      }
    });
  }, 
  deleteState: async (id,administrationId, callback) => {
    const sql = `call DeleteState('${id}',${administrationId})`;
    con.query(sql, (err, state) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, state);
      }
    });
  }, 

};
