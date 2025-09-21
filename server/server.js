import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors'
import userRouter from './routes/userRouter.js';
import adminRouter from './routes/adminRouter.js';
import connectDB from './configs/db.js';
import connectCloudinary from './configs/cloudinary.js';
import 'dotenv/config'
import campaignRouter from './routes/campaignRouter.js';
import contactRouter from './routes/contactRouter.js';

const app = express();
const port = process.env.PORT || 4001

await connectDB()
await connectCloudinary()

const allowedOrigins = ['http://localhost:5173']



// middleware configuration
app.use(express.json())
app.use(cookieParser())
app.use(cors({origin:allowedOrigins, credentials:true}))

app.get('/', (req, res) => res.send('API is working'))

app.use('/api/user', userRouter)
app.use('/api/admin', adminRouter)
app.use('/api/campaign', campaignRouter)
app.use("/api/contact", contactRouter);


app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`)
})