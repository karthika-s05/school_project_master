const subjectController = require("../models/subject");
const common=require('../common')

module.exports = {
  getSubject: async (req, res) => {
    const id=req.params.id
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await subjectController.getSubject(
          id,
          administrationId,
          (err, Subject) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Subject list not retrived",
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: "Subject list retrived success",
                data: Subject[0],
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
  createSubject: async (req, res) => {
    const id = req.body.id;
    const subjectInfo = req.body;
    const administrationId=req.user.administrationId;
    console.log("hkbfjhkbb",id);
    try {
      const ip=await common.ipAddress();
      const subjectUrl1=`http://${ip}:5010`+'/'+req.file.path;
      const subjectUrl=subjectUrl1.split('\\').join('/');
      // const subjectUrl1=appRoot+'/'+req.file.path;
      // const subjectUrl=subjectUrl1.split('\\').join('/');
      if (!id && !subjectInfo) {
        res.send("Missing Credential");
      } else {
        await subjectController.createSubject(
          id,
          subjectInfo,
          administrationId,
          subjectUrl,
          (err, Subject) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `Subject  not ${message}`,
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "Success",
                message: `Subject ${message} success`,
                data: Subject,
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
  createSubjects:async (req, res) => {
    const id = req.body.id;
    const subjectInfo = req.body;
    const administrationId=req.user.administrationId;
    const subjectUrl="no image";
    console.log("hkbfjhkbb",id);
    try {
      if (!id && !subjectInfo) {
        res.send("Missing Credential");
      } else {
        await subjectController.createSubject(
          id,
          subjectInfo,
          administrationId,
          subjectUrl,
          (err, Subject) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `Subject  not ${message}`,
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "Success",
                message: `Subject ${message} success`,
                data: Subject,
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
  deleteSubject: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await subjectController.deleteSubject(
          id,
          administrationId,
          (err, Subject) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Subject  not deleted",
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: "Subject deleted success",
                data: Subject,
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
