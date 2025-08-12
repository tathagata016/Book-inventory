const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")
const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");
const app=express()

app.use(cors());
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/bookinventory").then(async () => {
  console.log("MongoDB connected");

});


app.get("/", (req, res) => {
    res.send("Hello, Express!");
});


app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);



app.listen(8000,()=>{
    console.log("App starting at 8000")
})