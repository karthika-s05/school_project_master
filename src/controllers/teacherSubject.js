const teacherSubject = require("../models/teacherSubject");

module.exports = {
  getteacherSubject: async (req, res) => {
    let role=req.user.role
    const id = req.body.id;
    const classId = role==='Admin'?req.body.classId:req.user.classId;
    const sectionId = role==='Admin'?req.body.sectionId:req.user.sectionId;
    const subjectId = role==='Admin'?req.body.subjectId:req.user.subjectId;
    const administrationId = req.user.administrationId;
    try {

      if (!classId || !sectionId || !administrationId) {
        throw "Missing Credential";
      } else {
        await teacherSubject.getteacherSubject(id,
          classId,
          sectionId,
          subjectId,
          administrationId,
          (err, teacherSubject) => {
            if (err) {
              res.send({
                status: "Error",
                message: "teacherSubject list not retrived",
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: "teacherSubject list retrived success",
                data: teacherSubject[0],
              };
              res.send(data);
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  createteacherSubject: async (req, res) => {
    let role=req.user.role
    const id = req.body.id;
    const staffId = req.body.staffId;
    const classId = role==='Admin'?req.body.classId:req.user.classId;
    const sectionId = role==='Admin'?req.body.sectionId:req.user.sectionId;
    const subjectId = role==='Admin'?req.body.subjectId:req.user.subjectId;
    const administrationId = req.user.administrationId;
  
    try {
      if (!staffId || !classId || !sectionId || !administrationId) {
        throw "Missing Credential";
      } else {
        await teacherSubject.createteacherSubject(
          id,
          staffId,
          classId,
          sectionId,
          subjectId,
          administrationId,
          (err, teacherSubject) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `teacherSubject list not ${message}`,
                data: err,
              });
            } else {
              data = {
                status: "Success",
                message: `teacherSubject ${message} success`,
              };
              res.send(data);
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  deleteteacherSubject: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        throw "Missing Credential";
      } else {
        await teacherSubject.deleteteacherSubject(
          id,
          administrationId,
          (err, teacherSubject) => {
            if (err) {
              res.send({
                status: "Error",
                message: "teacherSubject list not deleted",
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: "teacherSubject deleted success",
              };
              res.send(data);
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
};
