import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
})
import connectDB from "./db/mongo.js";
import app from "./app.js";


const port = process.env.PORT || 3000


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost: ${port}`)
})

connectDB();


