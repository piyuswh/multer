const express=require('express')
const router=express.Router()
router.get('/dashboard',(req,res)=>{
    res.send("User Dashboard")
})
router.get('/profile',(req,res)=>{
    res.send("User Profile")
})
router.get('/cart',(req,res)=>{
    res.send("User Cart")
})
router.get('/settings',(req,res)=>{
    res.send("User Settings")
})
module.exports=router