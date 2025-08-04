const express=require('express')
const router=express.Router()
let products=[
    {"Name":"Iphone","Category":"Mobile",id:1000},
    {"Name":"Tv","Category":"Electronics",id:1001},
    {"Name":"Heater","Category":"Electronics",id:1002},
    {"Name":"Ac","Category":"Electronics",id:1003},
    {"Name":"Iphone","Category":"Mobile",id:1004}
]
router.get('./products',(req,res)=>{
    res.send(products)
 
})
router.get('/products/:category/:id',(req,res)=>{
    let id=parseInt(req.params.id);
    let product=products.find((val)=>val["Category"]==req.params.category&&val.id==id)
    if(product)
        return res.status(200).send(product)
    else
        return res.status(404).send("Product Not found")
})


module.exports=router