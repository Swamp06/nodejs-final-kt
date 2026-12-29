import express from "express"
import doctorRouter from "./src/routes/doctorRoute.js"
import userRouter from "./src/routes/userRoute.js"
import connect from "./src/config/db.js"
import cors from "cors"
import fileUpload from "express-fileupload"
import categoryRouter from "./src/routes/CategoryRoute.js"
import 'dotenv/config'

const app = express()
app.use(express.json())
app.use(fileUpload({}))
app.use(cors())
connect()
app.use("/api/doctors" , doctorRouter)
app.use("/api/user" , userRouter)
app.use("/api/categories" , categoryRouter)

const PORT = process.env.PORT || 4000

app.listen(PORT , ()=>{
    console.log("Сервер успешно запущен:" , `http://localhost:${PORT}`);
    
})