require('dotenv').config();
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const connectDB = require('./config/db');
const cors = require("cors");

var app = express();   // 👈 create app FIRST

// ✅ CORS middleware
app.use(cors({
  origin: "http://localhost:3001", // change to your React port
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// ✅ connect DB
connectDB();

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var authRouter = require('./routes/auth');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ✅ routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/auth', authRouter);

module.exports = app;
