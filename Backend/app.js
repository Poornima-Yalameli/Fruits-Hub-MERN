if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const fruitRoutes = require("./routes/fruitRoutes.js");
const userRoutes = require("./routes/userRoutes.js");
const cartRoutes = require("./routes/cartRoutes.js");
const adminRoutes = require("./routes/adminRoutes.js");
const orderRoutes = require("./routes/orderRoutes.js");
const adminOrderRoutes = require("./routes/adminOrderRoutes.js");
const notificationRoutes = require("./routes/notificationRoutes.js");

const User = require("./models/userSchema.js");

const app = express();
const PORT = process.env.PORT || 4000;

//mongoDB connection
// const MONGO_URL = "mongodb://127.0.0.1:27017/Fruits_Hub";
const dburl = process.env.MONGOATLAS_URL;

//middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

main()
  .then(async () => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dburl);
}

//Routes
app.use("/api", fruitRoutes);
app.use("/api", userRoutes);
app.use("/api", cartRoutes);
app.use("/api", adminRoutes);
app.use("/api", orderRoutes);
app.use("/api", adminOrderRoutes);
app.use("/api", notificationRoutes);

app.get("/", (req, res) => {
  res.redirect("/user"); // or "/admin"
});

// Serve React static files first
app.use(express.static(path.join(__dirname, "../Frontend/build")));

// For any other route (that isn't a static file or backend API), serve index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../Frontend/build", "index.html"));
});

//server setup
app.listen(PORT, () => {
  console.log(`Server is listening to PORT ${PORT}`);
});
