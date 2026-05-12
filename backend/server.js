require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const api = express();
const cors=require("cors");
// env variables
const url = process.env.URL;
const port = process.env.PORT;

let corsoption={
  origin:['http://localhost:5173']
};
// mongodb connection
// middleware
api.use(express.json());
api.use(cors(corsoption));
mongoose.connect(url)
  .then(() => {
    console.log("Database Connected");
  })
  .catch((error) => {
    console.log(error);
  });



// routes
const userRouter = require("./routes/user");
const blog=require("./routes/blog");


api.use(userRouter);
api.use(blog);

// server
api.listen(port, () => {
  console.log(`Server running on port ${port}`);
});