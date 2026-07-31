const con = require("../config/dbConfig");

module.exports = {
  getclassTeacher: async (id, classId, sectionId, administrationId, callback) => {
    // sp_GetClassTeacher joins tbl_teachers; new staff exist only in `staff`,
    // so mapped rows were saved but never returned. Query staff instead.
    const sql = `
      SELECT ct.id,
        s.staffId AS staffId,
        cm.id AS classId,
        sm.id AS sectionId,
        TRIM(CONCAT(IFNULL(s.firstName, ''), ' ', IFNULL(s.lastName, ''))) AS ClassTeacherName,
        cm.name AS className,
        sm.name AS sectionName
      FROM tbl_classteachermap ct
      JOIN staff s ON ct.staffId = s.staffId
      JOIN classMaster cm ON ct.classId = cm.id
      JOIN sectionMaster sm ON ct.sectionId = sm.id
      WHERE (? = 0 OR ct.id = ?)
        AND (? = 0 OR ct.classId = ?)
        AND (? = 0 OR ct.sectionId = ?)
        AND ct.administrationId = ?
        AND ct.isActive = '1'
      ORDER BY ct.id DESC
    `;
    const params = [
      Number(id) || 0,
      Number(id) || 0,
      Number(classId) || 0,
      Number(classId) || 0,
      Number(sectionId) || 0,
      Number(sectionId) || 0,
      Number(administrationId),
    ];
    con.query(sql, params, (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, [rows]);
      }
    });
  },
  createclassTeacher: async (
    id,
    staffId,
    classId,
    sectionId,
    administrationId,
    callback
  ) => {
    const sql =
      "CALL sp_InsertUpdateClassTeacherMap(?, ?, ?, ?, ?)";
    const params = [
      Number(id) || 0,
      String(staffId),
      Number(classId),
      Number(sectionId),
      Number(administrationId),
    ];
    con.query(sql, params, (err, classTeacher) => {
      if (err) {
        console.log(err);
        callback(err, null);
      } else {
        callback(null, classTeacher);
      }
    });
  },
  deleteclassTeacher: async (id, administrationId, callback) => {
    const sql = "CALL sp_DeleteClassTeacherMap(?, ?)";
    con.query(
      sql,
      [Number(id), Number(administrationId)],
      (err, classTeacher) => {
        if (err) {
          callback(err, null);
        } else {
          callback(null, classTeacher);
        }
      }
    );
  },
};
