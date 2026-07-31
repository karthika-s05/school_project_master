const nationalityModel = require("../models/nationality");

module.exports = {
  getNationality: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (id === undefined || id === null || administrationId === undefined) {
        return res.send({ status: "Error", message: "Missing Credential", data: null });
      }
      await nationalityModel.getNationality(
        id,
        administrationId,
        (err, nationality) => {
          if (err) {
            return res.send({
              status: "Error",
              message: "Nationality list not retrived",
              data: err.sqlMessage || err.message,
            });
          }
          return res.send({
            status: "success",
            message: "Nationality list retrived success",
            data: nationality[0],
          });
        }
      );
    } catch (error) {
      return res.send({
        status: "Error",
        message: error.message || String(error),
        data: error.message || String(error),
      });
    }
  },

  createNationality: async (req, res) => {
    const id = req.body.id ?? 0;
    const { name, code } = req.body;
    const administrationId = req.user.administrationId;

    try {
      if (!name || !code) {
        return res.send({
          status: "Error",
          message: "Missing Credential",
          data: "Name and code are required",
        });
      }

      // Model / SP expect (id, code, name, administrationId) — do not swap.
      await nationalityModel.createNationality(
        id,
        code,
        name,
        administrationId,
        (err, nationality) => {
          const action = Number(id) === 0 ? "created" : "updated";
          if (err) {
            return res.send({
              status: "Error",
              message: `Nationality not ${action}`,
              data: err.sqlMessage || err.message,
            });
          }
          return res.send({
            status: "success",
            message: `Nationality ${action}`,
            data: nationality,
          });
        }
      );
    } catch (error) {
      return res.send({
        status: "Error",
        message: error.message || String(error),
        data: error.message || String(error),
      });
    }
  },

  deleteNationality: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id || administrationId === undefined) {
        return res.send({ status: "Error", message: "Missing Credential", data: null });
      }
      await nationalityModel.deleteNationality(
        id,
        administrationId,
        (err, nationality) => {
          if (err) {
            return res.send({
              status: "Error",
              message: "Nationality not deleted",
              data: err.sqlMessage || err.message,
            });
          }
          return res.send({
            status: "success",
            message: "Nationality deleted success",
            data: nationality,
          });
        }
      );
    } catch (error) {
      return res.send({
        status: "Error",
        message: error.message || String(error),
        data: error.message || String(error),
      });
    }
  },
};
