const express = require("express");
const cors = require("cors");
require("dotenv").config();
// const con = require("./src/config/dbConfig");
const bodyParser = require("body-parser");
const errorHandler = require("./errorHandler");
const auth = require("./src/middleware/auth");
const app = express();
app.use((req, res, next) => {
  if (req.url.startsWith("/index.js")) {
    req.url = req.url.substring(9) || "/";
  }
  next();
});
const corsOptions = {
  origin: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204,
};
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use("/uploads", express.static("uploads"));
app.use(bodyParser.urlencoded({ extended: true }));
const path = require("path");
global.appRoot = path.resolve(__dirname);

// Parse JSON bodies (for JSON data)
app.use(bodyParser.json());

const port = process.env.PORT || 5010;

const bloodGroupRoute = require("./src/routes/bloodGroup");
app.use("/bloodgroup_master", auth, bloodGroupRoute);

const nationality = require("./src/routes/nationality");
app.use("/nationality_master", auth, nationality);

const state = require("./src/routes/state");
app.use("/state_master", auth, state);

const city = require("./src/routes/city");
app.use("/city_master", auth, city);

const classSection = require("./src/routes/classSection");
app.use("/academic", auth, classSection);

const subject = require("./src/routes/subject");
app.use("/subject_master", auth, subject);

const religion = require("./src/routes/religion");
app.use("/religion_master", auth, religion);

const community = require("./src/routes/community");
app.use("/community_master", auth, community);

const classTeacher = require("./src/routes/classTeacher");
app.use("/classTeacher_mapping", auth, classTeacher);

const teacherSubject = require("./src/routes/teacherSubject");
app.use("/teacherSubject_mapping", auth, teacherSubject);

const grade = require("./src/routes/grade");
app.use("/examReport_grade", auth, grade);

app.listen(port, (req, res) => {
  console.log(`server is running the port at ${port}`);
});
