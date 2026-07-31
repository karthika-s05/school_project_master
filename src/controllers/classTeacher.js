const classTeacher = require("../models/classTeacher");

module.exports = {
  getclassTeacher: async (req, res) => {
    console.log(req.body);
    const role = req.user.role;
    const id = req.body.id ?? 0;
    // Admin list uses classId/sectionId = 0 to mean "all"
    const classId =
      role === "Admin" ? req.body.classId ?? 0 : req.user.classId;
    const sectionId =
      role === "Admin" ? req.body.sectionId ?? 0 : req.user.sectionId;
    const administrationId = req.user.administrationId;
    try {
      if (!administrationId) {
        return res.send({
          status: "Error",
          message: "Missing Credential",
          data: null,
        });
      }
      await classTeacher.getclassTeacher(
        id,
        classId,
        sectionId,
        administrationId,
        (err, rows) => {
          if (err) {
            return res.send({
              status: "Error",
              message: "classTeacher list not retrived",
              data: err.sqlMessage || err.message || err,
            });
          }
          return res.send({
            status: "success",
            message: "classTeacher list retrived success",
            data: rows[0],
          });
        }
      );
    } catch (error) {
      res.send({
        status: "Error",
        message: error.message || String(error),
        data: null,
      });
    }
  },
  createclassTeacher: async (req, res) => {
    const role = req.user.role;
    const id = req.body.id ?? 0;
    const staffId = req.body.staffId;
    const classId =
      role === "Admin" ? req.body.classId : req.user.classId;
    const sectionId =
      role === "Admin" ? req.body.sectionId : req.user.sectionId;
    const administrationId = req.user.administrationId;
    try {
      if (!staffId || !classId || !sectionId || !administrationId) {
        return res.send({
          status: "Error",
          message: "Missing Credential",
          data: null,
        });
      }
      await classTeacher.createclassTeacher(
        id,
        staffId,
        classId,
        sectionId,
        administrationId,
        (err) => {
          const message = id == 0 ? "created" : "updated";
          if (err) {
            return res.send({
              status: "Error",
              message: `classTeacher list not ${message}`,
              data: err.sqlMessage || err.message || err,
            });
          }
          return res.send({
            status: "Success",
            message: `classTeacher ${message} success`,
          });
        }
      );
    } catch (error) {
      res.send({
        status: "Error",
        message: error.message || String(error),
        data: null,
      });
    }
  },
  deleteclassTeacher: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        throw "Missing Credential";
      } else {
        await classTeacher.deleteclassTeacher(
          id,
          administrationId,
          (err, classTeacher) => {
            if (err) {
              res.send({
                status: "Error",
                message: "classTeacher list not deleted",
                data: err,
              });
            } else {
              console.log("first")
              data = {
                status: "success",
                message: "classTeacher deleted success",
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
