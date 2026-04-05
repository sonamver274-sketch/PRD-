 import express from "express" ;
 import cors from "cors"
 import healthCheckRouter from "./routes/healthcheck-router.js"
import authRouter from "./routes/authrouter.js";

import cookieParser from "cookie-parser";


 const app = express();
// basic configuration
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true , limit:"16kb"}))
app.use(express.static("public"));
app.use(cookieParser())

// cors configurations
app.use(cors({
    origin: process.env.CROS_ORIGIN?.split(",")
|| "http://localhost:5173" , credentials:true , 
methods: ["GET" , "PUT" , "POST" , "PATCH" , "DELETE" , "OPTIONS"] , allowedHeaders:["Content-Type" , "Authorization"] }));

// imort the router 
app.use("/app/v1/healthcheck" , healthCheckRouter);
app.use("/app/v1/authrouter" , authRouter);


app.get("/",(req , res)=>{
    res.send("welcome to bhkk");
});

 export default app ; 