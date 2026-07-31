const con = require("../config/dbConfig");
module.exports = {
  getClass: async (id, administrationId, callback) => {

    const sql = `CALL GetClassMaster(${id},${administrationId})`;
    con.query(sql, (err, classData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, classData);
      }
    });
  },
  createClass: async (id, name, administrationId, callback) => {
    const sql = `CALL InsertOrUpdateClassMaster(${id},'${name}',${administrationId})`;
    con.query(sql, (err, classData) => {
      console.log(sql);
      if (err) {
        callback(err, null);
      } else {
        callback(null, classData);
      }
    });
  },
  deleteClass: async (id, administrationId, callback) => {
    const sql = `CALL DeleteClassMaster(${id},${administrationId})`;
    con.query(sql, (err, classData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, classData);
      }
    });
  },
  getSection: async (id, administrationId, callback) => {
    const sql = `CALL GetSectionMaster(${id},${administrationId})`;
    con.query(sql, (err, sectionData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, sectionData);
      }
    });
  },
  createSection: async (id, name, administrationId, callback) => {

    const sql = `CALL InsertOrUpdateSectionMaster(${id},'${name}',${administrationId})`;
    con.query(sql, (err, sectionData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, sectionData);
      }
    });
  },
  deleteSection: async (id, administrationId, callback) => {
    const sql = `CALL DeleteSectionMaster(${id},${administrationId})`;
    con.query(sql, (err, sectionData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, sectionData);
      }
    });
  },
  getclassSectionMap: async (id, administrationId, callback) => {
    const sql = `CALL GetClassSectionMap(${id},${administrationId})`;
    con.query(sql, (err, classSectionMapData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, classSectionMapData);
      }
    });
  },
  classSectionMapExists: (
    classId,
    sectionId,
    administrationId,
    excludeId,
    callback
  ) => {
    const sql = `CALL GetClassSectionMap(0,${administrationId})`;
    con.query(sql, (err, classSectionMapData) => {
      if (err) {
        callback(err, null);
        return;
      }
      const rows = Array.isArray(classSectionMapData?.[0])
        ? classSectionMapData[0]
        : [];
      const exists = rows.some(
        (row) =>
          Number(row.classId) === Number(classId) &&
          Number(row.sectionId) === Number(sectionId) &&
          Number(excludeId || 0) !== Number(row.id)
      );
      callback(null, exists);
    });
  },
  createclassSectionMap: async (
    id,
    classSecInfo,
    administrationId,
    callback
  ) => {
    const classId = classSecInfo.classId;
    const sectionId = classSecInfo.sectionId;
    const totalCount = classSecInfo.totalCount;
    const sql = `CALL InsertOrUpdateClassSectionMap(${id},${classId},${sectionId},${totalCount},${administrationId})`;
    con.query(sql, (err, classSectionMapData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, classSectionMapData);
      }
    });
  },
  deleteclassSectionMap: async (id, administrationId, callback) => {
    const sql = `CALL DeleteClassSectionMap(${id},${administrationId})`;
    con.query(sql, (err, classSectionMapData) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, classSectionMapData);
      }
    });
  },
};
