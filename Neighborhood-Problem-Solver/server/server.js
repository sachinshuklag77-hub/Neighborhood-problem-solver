require("dotenv").config();


const express=require("express");
const cors=require("cors");


require("./config/db");


const issueRoutes=require("./routes/issueRoutes");
const userRoutes = require("./routes/userRoutes");


const app=express();



app.use(cors());

app.use(express.json());



app.use("/api/issues",issueRoutes);
app.use("/api/users",userRoutes);


app.listen(process.env.PORT,()=>{

console.log(
`Server running on port ${process.env.PORT}`
);

});