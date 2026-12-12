import app from "./app.js"
import connectToDB from "./config/db.js";
import "dotenv/config";
const PORT =process.env.PORT


connectToDB()

app.listen(PORT,()=>{
    console.log(`server listen on prot no ${PORT}`)
})