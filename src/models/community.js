const con = require("../config/dbConfig");
module.exports = {
  getCommunity: async (id, administrationId, callback) => {
    const sql = `call GetCommunity(${id},${administrationId})`;
    con.query(sql, (err, Community) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, Community);
      }
    });
  },
  createCommunity: async (id, communityInfo,administrationId, callback) => {
    const code = communityInfo.code;
    const name = communityInfo.name;
    const sql = `call InsertOrUpdateCommunity(${id},'${code}','${name}',${administrationId})`;
    con.query(sql, (err, Community) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, Community);
      }
    });
  },
  deleteCommunity: async (id, administrationId, callback) => {
    const sql = `call DeleteCommunity('${id}',${administrationId})`;
    con.query(sql, (err, Community) => {
      console.log(sql);
      if (err) {
        callback(err, null);
      } else {
        callback(null, Community);
      }
    });
  },
};
