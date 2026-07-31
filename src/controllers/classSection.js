const classSectionModel = require("../models/classSection");
const con = require("../config/dbConfig");

module.exports = {
  getClass: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        classSectionModel.getClass(id, administrationId, (err, classData) => {
          if (err) {
            res.send({ status: "Error", message: "Class list not retrived", data: err });
          } else {
            res.send({ status: "success", message: "Class list retrived success", data: classData[0] });
          }
        });
      }
    } catch (error) {
      res.send(error);
    }
  },
  createClass: async (req, res) => {
    const { id, name } = req.body;
    const administrationId = req.user.administrationId;
    console.log(req.body);
    try {
      if (!name) {
        res.send("Missing Credential");
      } else {
        const message = id == 0 ? "created" : "updated";
        classSectionModel.createClass(
          id,
          name,
          administrationId,
          (err, classData) => {
            if (err) {
              res.send({
                status: "Error",
                message: `Failed to ${message} class`,
                data: err.sqlMessage,
              });
            } else {
              res.send({ status: "success", message: `Class ${message} success`, data: classData });
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  deleteClass: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id) {
        res.send("Missing Credential");
      } else {
        classSectionModel.deleteClass(
          id,
          administrationId,
          (err, classData) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Failed to delete class",
                data: err.sqlMessage,
              });
            } else {
              res.send({ status: "success", message: "Class deleted success", data: classData });
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  updateAgeLimit: async (req, res) => {
    const { fromDate, toDate, classFor } = req.body;
    const { administrationId } = req.user;
    try {
      if (!fromDate || !toDate || !classFor || !administrationId) {
        throw `Missing Credential`
      } else {
        const sql = `call sp_updateAgeLimit("${fromDate}","${toDate}",${classFor},${administrationId})`;
        con.query(sql, (err, result) => {
          if (err) {
            data = {
              status: "Error",
              message: err.sqlMessage,
              data: err.sqlMessage,
            }
            res.send(data);
          } else {
            data = {
              status: "Success",
              message: "Age limit updated",
              data: "Age limit updated"
            }
            res.send(data);
          }
        })

      }
    } catch (error) {
      data = {
        status: "Error",
        message: error,
        data: error,
      };
      res.send(data);
    }
  },
  checkDateValidation: async (req, res) => {
    const { dateOfBirth, classId } = req.body;
    const { administrationId } = req.user;
    try {
      if (!dateOfBirth || !classId || !administrationId) {
        throw `Missing Credential`
      } else {
        const sql = `call sp_checkDateValidation(${classId},${administrationId})`;
        con.query(sql, (err, result) => {
          if (err) {
            data = {
              status: "Error",
              message: err.sqlMessage,
              data: err.sqlMessage,
            }
            res.send(data);
          } else {
            const dateFrom = result[0][0].dateFrom;
            const dateTo = result[0][0].dateTo;
            if (!dateFrom || !dateTo) {
              const data = {
                status: "Success",
                checkValue: true
              };
              res.send(data);
            } else {
              const checkValue = dateOfBirth >= dateFrom && dateOfBirth <= dateTo;
              const data = {
                status: "Success",
                checkValue
              };
              res.send(data);

            }
          }
        })

      }
    } catch (error) {
      data = {
        status: "Error",
        message: error,
        data: error,
      };
      res.send(data);
    }
  },
  getSection: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        classSectionModel.getSection(
          id,
          administrationId,
          (err, sectionData) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Section list not retrived",
                data: err.sqlMessage,
              });
            } else {
              res.send({ status: "success", message: "Section list retrived success", data: sectionData[0] });
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  createSection: async (req, res) => {
    const id = req.body.id;
    const name = req.body.name;
    const administrationId = req.user.administrationId;
    try {
      if (!name) {
        res.send("Missing Credential");
      } else {
        const message = id == 0 ? "created" : "updated";
        classSectionModel.createSection(
          id,
          name,
          administrationId,
          (err, sectionData) => {
            if (err) {
              res.send({
                status: "Error",
                message: `Failed to ${message} section`,
                data: err.sqlMessage,
              });
            } else {
              res.send({ status: "success", message: `Section ${message} success`, data: sectionData });
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  deleteSection: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && administrationId) {
        res.send("Missing Credential");
      } else {
        classSectionModel.deleteSection(
          id,
          administrationId,
          (err, sectionData) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Failed to delete section",
                data: err.sqlMessage,
              });
            } else {
              res.send({ status: "success", message: "Section deleted success", data: sectionData });
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  getclassSectionMap: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        classSectionModel.getclassSectionMap(
          id,
          administrationId,
          (err, classSectionMapData) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Class section map list not retrived",
                data: err.sqlMessage,
              });
            } else {
              res.send({ status: "success", message: "Class section map list retrived success", data: classSectionMapData[0] });
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  createclassSectionMap: async (req, res) => {
    const id = Number(req.body.id) || 0;
    const classSecInfo = req.body;
    const { classId, sectionId, totalCount } = classSecInfo;
    const administrationId = req.user.administrationId;
    const duplicateMessage =
      "Class or section already exists for this class-section combination.";

    try {
      if (
        classId === undefined ||
        classId === null ||
        classId === "" ||
        sectionId === undefined ||
        sectionId === null ||
        sectionId === "" ||
        totalCount === undefined ||
        totalCount === null ||
        totalCount === ""
      ) {
        res.send({
          status: "error",
          message: "Missing class, section, or total count.",
          data: "Missing Credential",
        });
        return;
      }

      const message = id === 0 ? "created" : "updated";

      classSectionModel.classSectionMapExists(
        classId,
        sectionId,
        administrationId,
        id,
        (dupErr, exists) => {
          if (dupErr) {
            res.send({
              status: "error",
              message: "Failed to validate class section map",
              data: dupErr.sqlMessage || dupErr.message,
            });
            return;
          }

          if (exists) {
            res.send({
              status: "error",
              message: duplicateMessage,
              data: duplicateMessage,
            });
            return;
          }

          classSectionModel.createclassSectionMap(
            id,
            classSecInfo,
            administrationId,
            (err) => {
              if (err) {
                res.send({
                  status: "error",
                  message: `${err.sqlMessage || err.message} Failed to ${message} class section map`,
                  data: err.sqlMessage || err.message,
                });
              } else {
                res.send({
                  status: "success",
                  message: `Class section map ${message} success`,
                  data: {
                    id,
                    classId: Number(classId),
                    sectionId: Number(sectionId),
                    totalCount: Number(totalCount),
                  },
                });
              }
            }
          );
        }
      );
    } catch (error) {
      res.send({
        status: "error",
        message: "Failed to create class section map",
        data: String(error),
      });
    }
  },
  deleteclassSectionMap: async (req, res) => {
    const id = req.params.id;
    const administrationId = req.user.administrationId;
    try {
      if (!id && !administrationId) {
        res.send("Missing Credential");
      } else {
        classSectionModel.deleteclassSectionMap(
          id,
          administrationId,
          (err, classSectionMapData) => {
            if (err) {
              res.send({
                status: "Error",
                message: "Failed to delete class section map",
                data: err.sqlMessage,
              });
            } else {
              res.send({ status: "success", message: "Class sectionMap deleted success", data: classSectionMapData });
            }
          }
        );
      }
    } catch (error) {
      res.send(error);
    }
  },
  classList: async (req, res) => {
    const id = req.body.id;
    const administrationId = req.user.administrationId;
    try {
      const sql = `CALL sp_getClassList(${id},${administrationId})`;
      con.query(sql, (err, classList) => {
        if (err) {
          res.send({
            status: "Error",
            message: "Class list not retrived",
            data: err.sqlMessage,
          });
        } else {
          res.send({
            status: "Success",
            message: "Class list retrived",
            data: classList[0],
          });
        }
      });
    } catch (error) {
      res.send({
        status: "Error",
        message: "Class list not retrived",
        data: error,
      });
    }
  },
  sectionList: async (req, res) => {
    const id = req.body.id;
    const classId = req.body.classId;
    const administrationId = req.user.administrationId;

    try {
      if (!classId) {
        throw `Missing Credential`;
      }
      const sql = `CALL sp_getSectionList(${id},${classId},${administrationId})`;
      con.query(sql, (err, sectionList) => {
        if (err) {
          res.send({
            status: "Error",
            message: "Section list not retrived",
            data: err.sqlMessage,
          });
        } else {
          res.send({
            status: "Success",
            message: "Section list retrived",
            data: sectionList[0],
          });
        }
      });
    } catch (error) {
      res.send({
        status: "Error",
        message: "Section list not retrived",
        data: error,
      });
    }
  },
  memberCheck: async (req, res) => {
    const { classId, sectionId } = req.body;
    const administrationId = req.user.administrationId;
    try {
      if (!classId || !sectionId || !administrationId) {
        throw `Missing Credential`;
      } else {
        const sql = `CALL sp_memberCheck(${classId},${sectionId},${administrationId})`;
        con.query(sql, (err, memberCheck) => {
          if (err) {
            res.send({
              status: "Error",
              message: "Member count not retrived",
              data: err.sqlMessage,
            });
          } else {
            const studentCount = memberCheck[0][0].totalCount;
            const countValue = memberCheck[1][0].memberCount;
            const response =
              countValue >= studentCount ? "Section already filled" : "Allowed";
            res.send({
              status: "Success",
              message: "Member count retrived",
              data: response,
            });
          }
        });
      }
    } catch (error) {
      res.send({
        status: "Error",
        message: "Member count not retrived",
        data: error,
      });
    }
  },
};
