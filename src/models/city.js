const con = require("../config/dbConfig");
module.exports = {
  getCity: async (id,stateId, administrationId, callback) => {
    const sql = `call GetCity(${id},${stateId},${administrationId})`;
    con.query(sql, (err, City) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, City);
      }
    });
  },
  createCity: async (id, cityInfo,administrationId, callback) => {
    const stateId = cityInfo.stateId;
    const code = cityInfo.code;
    const name = cityInfo.name;
    const sql = `call InsertOrUpdateCity(${id},${stateId},'${code}','${name}',${administrationId})`;
    con.query(sql, (err, City) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, City);
      }
    });
  },
  deleteCity: async (id, administrationId, callback) => {
    const sql = `call DeleteCity('${id}',${administrationId})`;
    con.query(sql, (err, City) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, City);
      }
    });
  },
};
