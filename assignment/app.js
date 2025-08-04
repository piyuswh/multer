const express=require("express")
const app=express()
const products=require('./Routes/products')
app.use('/api',products)

app.listen(3000)