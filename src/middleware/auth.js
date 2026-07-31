const jwt = require("jsonwebtoken");
require("dotenv").config();

const auth = async (req, res, next) => {
  let token;
  let authHeader = req.headers.Authorization || req.headers.authorization;
  try {
    if (authHeader && authHeader.startsWith("Bearer")) {
      token = authHeader.split(" ")[1];

      let decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECERT);
      if (!decoded) {
        throw "User is not authorized";
      }
      req.user = decoded;
      console.log(req.user)
      next();

      if (!token) {
        throw "User is not authorized or token is missing";
      }
    } else {
      throw "Token Is Missing";
    }
  } catch (error) {
    res.status(401).send({ status: "Error", data: error });
  }
};

module.exports = auth;
