const express = require("express");
const mongoose = require("mongoose");
const passport = require("passport");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const cors = require("cors");
const morgan = require("morgan");
require("./config/passport-config")(passport);

mongoose
  .connect("mongodb://localhost:27017/internship")
  .then(console.log("Database connection successfull"))
  .catch((error) => {
    console.log("Database connection failed:", error.message);
  });

const app = express();

app.use(express.json());
app.set("trust proxy", "1");

app.use(morgan("dev"));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const store = MongoStore.create({
  mongoUrl: "mongodb://localhost:27017/internship",
  ttl: 7 * 24 * 60 * 60,
  autoRemove: "interval",
  autoRemoveInterval: 10,
});

app.use(
  session({
    secret: "hello world",
    resave: false,
    saveUninitialized: false,
    store: store,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.get("/", (req, res) => {
  res.send("Welcome to the backend server.");
});

app.use("/api/upload", require("./routes/uploadRecord"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/announcement", require("./routes/announcementRoutes"));
app.use("/api/complaint", require("./routes/complaintRoutes"));

app.listen("3000", () => {
  console.log("Server is running on port 3000");
});
