const express = require('express')
const dotenv = require('dotenv').config()

const app = express()

app.get('/home', (req,res)=>{
    res.json({message:'Ok'})
})

app.listen(process.env.port, ()=>{
    console.log("Started the server")
})

