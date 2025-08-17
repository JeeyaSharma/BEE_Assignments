const express = require("express");
const app = express();
const PORT = 3000;
require("dotenv").config();
const path = require("path");
const connectDB = require("./db/connectDB");
const todoRouter = require("./routes/todo.route")

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")))

app.use("/",todoRouter);

connectDB().then(()=>{
    app.listen(PORT,()=> console.log(`Server is running on Port ${PORT}`))
})
.catch((err)=>console.log(err));