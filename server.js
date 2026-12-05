const express= require('express')
require('dotenv').config();


const app= express();


app.get('/health',(req,res)=>{
    res.status(200).json({
        status:'ok',
        timestamp: new Date().toISOString()
    })
})

const PORT= process.env.PORT||5000;

app.listen(PORT,'0.0.0.0',()=>{
    console.log(`server started at http://localhost:${PORT}`)
})
