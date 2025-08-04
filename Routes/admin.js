const express=require("express")
const router=express.Router()

router.get('/dashboard',(req,res)=>{
    res.send("Admin Dashboard")
})
router.get('/profile',(req,res)=>{
    res.send("Admin Profile")
})
router.get('/Product',(req,res)=>{
    res.send("Admin Cart")
})
router.get('/Management',(req,res)=>{
    res.send("Admin Settings")
})
module.exports=router
