import express from "express";
const app = express();
const port = process.env.PORT || 3960;
app.listen(port, ()=>{
  console.log("server is runing")
});