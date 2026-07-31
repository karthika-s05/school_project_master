const communityModel = require("../models/community");

module.exports = {
  getCommunity: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await communityModel.getCommunity(
          id,
          administrationId,
          (err, community) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Community list not retrived",
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: "Community list retrived success",
                data: community[0],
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
  createCommunity: async (req, res) => {
    const id = req.body.id;
    const communityInfo = req.body;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !communityInfo) {
        res.send("Missing Credential");
      } else {
        await communityModel.createCommunity(
          id,
          communityInfo,
          administrationId,
          (err, community) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `Community  not ${message}`,
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "Success",
                message: `Community ${message} success`,
                data: community,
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
  deleteCommunity: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await communityModel.deleteCommunity(
          id,
          administrationId,
          (err, community) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Community  not deleted",
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: "Community deleted success",
                data: community,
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
