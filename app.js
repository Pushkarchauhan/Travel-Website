const mongoose = require("mongoose");
const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const app = express();
const flash = require("connect-flash");
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));
const session = require("express-session");
const passport = require('passport');
const localStrategy = require('passport-local');
const User = require('./models/user.js');

require('dotenv').config();
const PORT = process.env.PORT || 8080;
const DATABASE_URL = process.env.DATABASE_URL;
const userRouter = require("./routes/user.js");


const sessionOption = {
  secret: "mysuperscretcode",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

main()
  .then(() => console.log("Connection successful"))
  .catch(console.error);
async function main() {
  await mongoose.connect(DATABASE_URL);
}
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

//  Home page route
app.get("/", (req, res) => {
  res.render("listings/home.ejs");
});

app.use("/", userRouter);

//About Page

app.get("/about", (req, res) => {
  res.render("listings/about.ejs");
});

// app.get("/registerUser",async(req,res) =>{
//   let fakeUser = new User({
//     email: "student@gmail.com",
//     username: "delta-student",
//   });
//   let newUser = await User.register(fakeUser, "Hello World");
//   res.send(newUser);
// })


const reviewRouter = require("./routes/review.js");
app.use("/listings/:id/reviews", reviewRouter);

const listingRouter = require("./routes/listing.js");
app.use("/listings", listingRouter);

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found !"));
});

app.use((err, req, res, next) => {
  let { statusCode = 404, message = "Something Error Occured" } = err;
  res.status(statusCode).render("error.ejs", { message });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
