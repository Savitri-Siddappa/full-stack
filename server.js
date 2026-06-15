// const core=require('cors')
// const express = require('express')

// const mongoose = require('mongoose')

// require('dotenv').config()

// const app = express()
// app.use(cors())
// const port=process.env.PORT ;

// const{createacc,loginacc}=require("./controllers/user")

// const{createnotebook,getallnotes, updatenotebook,deletenotebook}=require("./controllers/notebook")
// const  authcheck=require("./middleware/auth")
// app.use(express.json())


const cors = require('cors') //importing the cors to handle frontend and 
const express=require("express")
const mongoose=require("mongoose")
require("dotenv").config()
const app=express() //app is server name
const port=process.env.PORT;
const {createacc, loginacc}=require("./controllers/user") //importing controllers
const{createnotebook,getallnotes,updatenotebook,deletenotebook}=require("./controllers/notebook") 
const authcheck=require("./middleware/auth")
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URL)
.then((r)=>{
    console.log("db is connected")
    app.listen(port,()=>{
        console.log(`Server is running port number ${port}`)
    })

})
.catch((e)=>{
    console.log(e.message)
})

app.post("/create",createacc)
app.post("/login",loginacc)

app.post("/notes/create",authcheck,createnotebook)
app.get("/notes/all",authcheck,getallnotes)
app.put("/notes/:id",updatenotebook)
app.delete("/notes/delete/:id",deletenotebook)