const bloodGroupModel = require("../models/bloodGroup");

module.exports = {
  getBloodGroup: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await bloodGroupModel.getBloodGroup(
          id,
          administrationId,
          (err, bloodGroup) => {
            if (err) {
              res.send({
                status: "Error",
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                data: bloodGroup[0],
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
  createBloodGroup: async (req, res) => {
    const id = req.body.id;
    const administrationId =req.user.administrationId;
    const bloodInfo = req.body;
    try {
      if (!id && !bloodInfo) {
        res.send("Missing Credential");
      } else {
        await bloodGroupModel.createBloodGroup(
          id,
          administrationId,
          bloodInfo,
          (err, bloodGroup) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `Blood group list not ${message}`,
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: `Blood group ${message} success`,
                data: bloodGroup,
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
  deleteBloodGroup: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await bloodGroupModel.deleteBloodGroup(
          id,
          administrationId,
          (err, bloodGroup) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Blood group list not deleted",
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: "Blood group deleted success",
                data: bloodGroup,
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
