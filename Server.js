const express = require("express")
const axios = require("axios")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.static("public"))

const API_KEY="402edc851f916865823f345f6d2e07bd"

app.get("/weather/:city", async (req,res)=>{

const city=req.params.city

try{

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

const response=await axios.get(url)

res.json(response.data)

}catch(err){

res.json({error:"City not found"})

}

})

app.listen(4000,()=>{
console.log("Server running http://localhost:4000")
})