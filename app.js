require("dotenv").config();
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const rateLimit = require("express-rate-limit");
const useragent = require("express-useragent");
const session = require("express-session");
const cron = require('node-cron');
const mysqldump = require('mysqldump');
const moment = require('moment');
const orderRouter = require("./routes/order");
const shopordersRouter = require("./routes/shoporders");
const shopRouter = require("./routes/shop.routes");
const roleRouter = require("./routes/role.routes");
const userRouter = require("./routes/user.routes");
const ownerRouter = require("./routes/owner.routes");
const cardOwnerRouter = require("./routes/card_owner.routes");
const messageRouter = require("./routes/message.routes");
const authRouter = require("./routes/auth");
const balanceRouter = require("./routes/balance");
const socketFunctions = require("./socket");

const cors = require("cors");
const errorHandler = require("./middlewares/error_handler");

const app = express();

app.use(session({ resave: true, secret: "123456", saveUninitialized: true }));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const whitelist = [process.env.WLIST];
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || whitelist.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};
app.use(cors(corsOptions));

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 15 minutes
  max: 5000, // limit each IP to 100 requests per windowMs
});
app.use(limiter);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(useragent.express());
app.use("/api/v1/order", orderRouter);
app.use("/api/v1/shoporder", shopordersRouter);
app.use("/api/v1/shops", shopRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/roles", roleRouter);
app.use("/api/v1/owners", ownerRouter);
app.use("/api/v1/card-owners", cardOwnerRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/balance", balanceRouter);
app.use("/api/v1/messages", messageRouter);
app.use(errorHandler);
app.use(logger("dev"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});

const port = 4008;
const http = require("http");
const socketIo = require("socket.io");
// const bot = require("./telegram_bot");
// const fs = require("fs");

// var options = {
//         key: fs.readFileSync('./STAR.ibrokestack.com_key'),
//         cert: fs.readFileSync('./ssl-bundle.crt'),
//     }

const server = http.createServer(app);
const io = socketIo(server);

io.on("connection", (socket) => {
  socketFunctions(socket);
});


const publicDirectoryPath = path.join(__dirname, "./public/db_backup");
const fileName = `${process.env.DB_DATABASE2}_${moment().format('YYYY_MM_DD')}.sql`


//---------- start telegram chatbot API

//------------- end ---------------------------------------

cron.schedule('* * * * *', async () => {
  await mysqldump({
    connection: {
      host: process.env.DB_HOST2,
      user: process.env.DB_USERNAME2,
      password: process.env.DB_PASSWORD2,
      database: process.env.DB_DATABASE2,
    },
    dumpToFile: `${publicDirectoryPath}/${fileName}`,
  }).then(() => {
    console.log('DB Backup Completed!')
  }).catch((err) => {
    console.error("err occur", err);
  });
});

server.listen(port, async () => {
  console.log(`Listening on ports ${port}`);
});

module.exports = app;
