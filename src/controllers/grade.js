const grade = require("../models/grade");

module.exports = {
  getoverAllGrade: async (req, res) => {
    const id = req.body.id;
    const administrationId = req.user.administrationId;
    try {
      grade.getoverAllGrade(id, administrationId, (err, grade) => {
        if (err) {
          res.send({
            status: "Error",
            message: "grade list not retrived",
            data: err,
          });
        } else {
          data = {
            status: "success",
            message: "grade list retrived success",
            data: grade[0],
          };
          res.send(data);
        }
      });
    } catch (error) {
      res.send(error);
    }
  },
  getoverAllGradeByMark: async (req, res) => {
    const mark = req.body.mark;
    const administrationId = req.user.administrationId;
    try {
      grade.getoverAllGradeByMark(mark, administrationId, (err, grade) => {
        if (err) {
          res.send({
            status: "Error",
            message: "grade list not retrived",
            data: err,
          });
        } else {
          data = {
            status: "success",
            message: "grade list retrived success",
            data: grade[0],
          };
          res.send(data);
        }
      });
    } catch (error) {
      res.send(error);
    }
  },
  createoverAllGrade: async (req, res) => {
    const { id, mark, gradeName, gradeDescription, remark } = req.body;
    console.log(req.body);
    const { userName, administrationId } = req.user;
    try {
      grade.createoverAllGrade(
        id,
        mark,
        gradeName,
        gradeDescription,
        remark,
        userName,
        administrationId,
        (err, grade) => {
          let respon = id === 0 ? "Created" : "Updated";
          if (err) {
            res.send({
              status: "Error",
              message: `grade list not ${respon}`,
              data: err,
            });
          } else {
            data = {
              status: "success",
              message: `grade list retrived ${respon}`,
            };
            res.send(data);
          }
        }
      );
    } catch (error) {
      res.send(error);
    }
  },
  deleteoverAllGrade: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      grade.deleteoverAllGrade(id, administrationId, (err, grade) => {
        if (err) {
          res.send({
            status: "Error",
            message: `grade list not deleted`,
            data: err,
          });
        } else {
          data = {
            status: "success",
            message: `grade list deleted success`,
          };
          res.send(data);
        }
      });
    } catch (error) {
      res.send(error);
    }
  },
  getsubjectWiseGrade: async (req, res) => {
    const id = req.body.id;
    const administrationId = req.user.administrationId;
    console.log(req.body);
    console.log(req.user);
    try {
      grade.getsubjectWiseGrade(id, administrationId, (err, grade) => {
        if (err) {
          res.send({
            status: "Error",
            message: "grade list not retrived",
            data: err,
          });
        } else {
          data = {
            status: "success",
            message: "grade list retrived success",
            data: grade[0],
          };
          res.send(data);
        }
      });
    } catch (error) {
      res.send(error);
    }
  },
  getsubjectWiseGradeByMark: async (req, res) => {
    const mark = req.body.mark;
    const administrationId = req.user.administrationId;
    try {
      grade.getsubjectWiseGradeByMark(mark, administrationId, (err, grade) => {
        if (err) {
          res.send({
            status: "Error",
            message: "grade list not retrived",
            data: err,
          });
        } else {
          data = {
            status: "success",
            message: "grade list retrived success",
            data: grade[0],
          };
          res.send(data);
        }
      });
    } catch (error) {
      res.send(error);
    }
  },
  createsubjectWiseGrade: async (req, res) => {
    const { id, mark, gradeName, gradeDescription, remark } = req.body;
    const { userName, administrationId } = req.user;
    try {
      grade.createsubjectWiseGrade(
        id,
        mark,
        gradeName,
        gradeDescription,
        remark,
        userName,
        administrationId,
        (err, grade) => {
          let respon = id === 0 ? "Created" : "Updated";
          if (err) {
            res.send({
              status: "Error",
              message: `grade list not ${respon}`,
              data: err,
            });
          } else {
            data = {
              status: "success",
              message: `grade list ${respon}`,
            };
            res.send(data);
          }
        }
      );
    } catch (error) {
      res.send(error);
    }
  },
  deletesubjectWiseGrade: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      grade.deletesubjectWiseGrade(id, administrationId, (err, grade) => {
        if (err) {
          res.send({
            status: "Error",
            message: `grade list not deleted`,
            data: err,
          });
        } else {
          data = {
            status: "success",
            message: `grade list deleted success`,
          };
          res.send(data);
        }
      });
    } catch (error) {
      res.send(error);
    }
  },
};
