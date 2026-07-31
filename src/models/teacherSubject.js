const con = require("../config/dbConfig");

module.exports = {
  getteacherSubject: async (
    id,
    classId,
    sectionId,
    subjectId,
    administrationId,
    callback
  ) => {
    // sp_GetclsTecSub joins tbl_teachers; new staff exist only in `staff`,
    // so mapped rows were saved but never returned. Query staff instead.
    console.log(id, classId, sectionId, subjectId, administrationId);
    const sql = `
      SELECT ts.id,
        ts.staffId AS staffId,
        cm.id AS classId,
        sm.id AS sectionId,
        sub.id AS subjectId,
        TRIM(CONCAT(IFNULL(s.firstName, ''), ' ', IFNULL(s.lastName, ''))) AS ClassTeacherName,
        cm.name AS className,
        sm.name AS sectionName,
        sub.name AS subject
      FROM tbl_teacherclasssubjectmap ts
      JOIN staff s ON ts.staffId = s.staffId
      JOIN classMaster cm ON ts.classId = cm.id
      JOIN sectionMaster sm ON ts.sectionId = sm.id
      JOIN subject sub ON ts.subjectId = sub.id
      WHERE (? = 0 OR ts.id = ?)
        AND (? = 0 OR ts.classId = ?)
        AND (? = 0 OR ts.sectionId = ?)
        AND (? = 0 OR ts.subjectId = ?)
        AND ts.administrationId = ?
        AND ts.isActive = '1'
      ORDER BY ts.id DESC
    `;
    const params = [
      Number(id) || 0,
      Number(id) || 0,
      Number(classId) || 0,
      Number(classId) || 0,
      Number(sectionId) || 0,
      Number(sectionId) || 0,
      Number(subjectId) || 0,
      Number(subjectId) || 0,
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
  createteacherSubject: async (
    id,
    staffId,
    classId,
    sectionId,
    subjectId,
    administrationId,
    callback
  ) => {
    const sql = `call sp_InsertUpdateClassTeacherSubjectMap(${id},'${staffId}',${classId},${sectionId},${subjectId},${administrationId})`;
    con.query(sql, (err, teacherSubject) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, teacherSubject);
      }
    });
  },
  deleteteacherSubject: async (id, administrationId, callback) => {
    const sql = `call sp_DeleteClassSubjectTeacher(${id},${administrationId})`;
    con.query(sql, (err, teacherSubject) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, teacherSubject);
      }
    });
  },
};
