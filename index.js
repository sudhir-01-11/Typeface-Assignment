import express from 'express'
import config from './config/config.js'
import userRouter from './routes/user.route.js';
import mongoose from 'mongoose';
import router from './routes/foodEntry.route.js';


const app=express();
app.use(express.json());

console.log(config.MONGO_URI);

async function start() {await mongoose.connect(config.MONGO_URI);
    console.log('MongoDB connected:', mongoose.connection.name);}


    start();
app.get('/api/user',(req,res)=>{
    res.status(200).json({
        message:"i am sudhir"
    })
})

app.use('/api/user', userRouter);


app.use('/api/foodEntry', router);


app.listen(config.PORT,(req,res)=>{
    console.log(`Application is running on ${config.PORT}`);
})

