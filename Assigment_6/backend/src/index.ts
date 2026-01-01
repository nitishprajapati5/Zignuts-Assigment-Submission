import express,{Express,Request,Response} from 'express'
import dotenv from 'dotenv'
import authRoute from '../routes/authRoute'
import categoryRoute from "../routes/categoryRoute"
import blogRoute from "../routes/blogRoute"
import cors from 'cors'
import path from 'path'
dotenv.config()

const app:Express=express()
const PORT=process.env.PORT||3001

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true,
}))

app.use("/uploads",express.static(path.join(process.cwd(),"uploads")))
app.use('/api/auth',authRoute)
app.use('/api/category',categoryRoute)
app.use("/api/blog",blogRoute)



app.get('/',(req:Request,res:Response)=>{
    res.send('Hello World!')
})

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})