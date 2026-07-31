const cityMasterController = require("../models/city");

module.exports = {
  getCity: async (req, res) => {
    const { stateId, id } = req.body;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await cityMasterController.getCity(
          id,
          stateId,
          administrationId,
          (err, City) => {
            if (err) {
              res.send({
                status: "Error",
                message: "City list not retrived",
                data: err,
              });
            } else {
              data = {
                status: "success",
                message: "City list retrived success",
                data: City[0],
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
  createCity: async (req, res) => {
    const id = req.body.id;
    const cityInfo = req.body;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !cityInfo) {
        res.send("Missing Credential");
      } else {
        await cityMasterController.createCity(
          id,
          cityInfo,
          administrationId,
          (err, City) => {
            const message = id == 0 ? "created" : "updated";
            if (err) {
              res.send({
                status: "Error",
                message: `City not ${message}`,
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: `City ${message} success`,
                data: City,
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
  deleteCity: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        await cityMasterController.deleteCity(
          id,
          administrationId,
          (err, City) => {
            if (err) {
              res.send({
                status: "Error",
                message: "City not deleted",
                data: err.sqlMessage,
              });
            } else {
              data = {
                status: "success",
                message: "City deleted success",
                data: City,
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
