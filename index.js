const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()

let app = express()
app.use(express.json())

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Name should be at least 3 characters long"]
    },
    age:{
        type:Number,
        required:[true,"Age is required"],
        min:[16,"Age should be at least 16"],
    },
    email:{
        type:String,
        required:[true,"Please enter your email"],
        unique:[true,"Email already registered"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Min 8 char are required"],
    },
    height:{
        type:Number,
        required:[true,"Height field is mandatory"]
    },
    weight:{
        type:Number,
        required:[true,"Weight field is mandatory"]
    },
    role:{
        type:String,
        required:[true,"Role field is mandatory"],
        enum:["user","admin"]
    }
},{timestamps:true})

let userModel = mongoose.model("users",userSchema)

app.post('/register',(req,res)=>{
    let body=req.body
    userModel.create(body)
    .then(()=>console.log("user registered successfully"))
    .catch((err)=>console.log(err))
})

app.get('/users',(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
})


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to Database'))
    .catch((err) => console.log(err))

app.listen(process.env.port || 3000,()=>{
    console.log('Server is running on port 3000');
})