const religionModel = require("../models/religion");
const con = require("../config/dbConfig");

module.exports = {
  getReligion: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await religionModel.getReligion(
          id,
          administrationId,
          (err, religion) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Religion list not retrived",
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: "Religion list retrived success",
                data: religion[0],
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
  createReligion: async (req, res) => {
    const id = req.body.id;
    const religion = req.body.name;
    const administrationId = req.user.administrationId;

    try {
      if (!id && !religion) {
        res.send("Missing Credential");
      } else {
        await religionModel.createReligion(
          id,
          religion,
          administrationId,
          (err, religion) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `Religion  not ${message}`,
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "Success",
                message: `Religion ${message} success`,
                data: religion,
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
  deleteReligion: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await religionModel.deleteReligion(
          id,
          administrationId,
          (err, religion) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Religion  not deleted",
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: "Religion deleted success",
                data: religion,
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
  getQualification: async (req, res) => {
    const { id } = req.body;
    try {
      const sql = `Call sp_getQualification(${id})`;
      con.query(sql, (err, qualification) => {
        if (err) {
          res.send({
            status: "Error",
            message: "Qualification not retrived",
            data: err.sqlMessage,
          });
        } else {
          res.send({
            status: "Success",
            message: "Qualification retrived success",
            data: qualification[0],
          });
        }
      });
    } catch (error) {
      res.send({
        status: "Error",
        message: "Qualification not retrived",
        data: error
      });
    }
  },
};
