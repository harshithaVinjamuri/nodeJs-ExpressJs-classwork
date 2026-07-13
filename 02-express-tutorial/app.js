const express=require('express');
const path = require('path')
const app=express()
let{people}= require('./data')

//static assets
app.use(express.static('./methods-public'))
//parse from data
app.use(express.urlencoded({extended: false}))

app.get('/api/people',(req,res)=>{
    res.status(200).json({success:true,data:people})
})
app.post('/login',(res,req)=>{
    const {name}=req.body;
    if(name){
        return res.status(200).send('Welcome')
    }
    res.status(401).send('bad login credentials')
})

app.listen(5000,()=>{
    console.log('server is lisetning on port 5000....')
}) 


