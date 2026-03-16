const express =  require("express")
const app =  express()
const dotenv = require("dotenv");
const cookieParser =  require("cookie-parser");
const cors = require("cors"); 
dotenv.config();
const mongoose =  require("mongoose")
const port = process.env.port;


app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser())
app.use(cors({
      origin: "http://localhost:4200", // your Angular frontend URL
      credentials: true               // allow cookies to be sent
}))

connect_mongo = async()=>
{
      try
      {
         const mongooconnect =  await mongoose.connect(process.env.MONGO_URL)
         if (mongooconnect)
         {
            console.log("mongodb is connected")
            app.listen(port,()=>
            {
                  console.log(`app is running at http://localhost:${port}`)
            })
         }



         
      }
      catch(err)
      {
            console.log("not able to connect the mongo",err)
      }
}
app.use("/api/auth",require("./routes/loginroute"))
app.use("/api/auth",require("./routes/signuproute"))

connect_mongo()
