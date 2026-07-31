const stateMasterModel = require("../models/state");

module.exports = {
  getState: async (req, res) => {
    const { id, nationId } = req.body;
    const administrationId = req.user.administrationId;
    try {
      if (!administrationId && !nationId) {
        res.send("Missing Credential");
      } else {
        await stateMasterModel.getState(
          id,
          nationId,
          administrationId,
          (err, state) => {
            if (err) {
              res.send({
                status: "Error",
                message: "State list not retrived",
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: "State list retrived success",
                data: state[0],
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
  createState: async (req, res) => {
    const { id, name, code, nationId } = req.body;
    const administrationId = req.user.administrationId;
    try {
      if (!name && !code && !nationId) {
        res.send("Missing Credential");
      } else {
        await stateMasterModel.createState(
          id,
          nationId,
          code,
          name,
          administrationId,
          (err, state) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `State  not ${message}`,
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: `State ${message} success`,
                data: state,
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
  deleteState: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await stateMasterModel.deleteState(
          id,
          administrationId,
          (err, state) => {
            if (err) {
              res.send({
                status: "Error",
                message: "State not deleted",
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: "State deleted success",
                data: state,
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
