const express=require('express')
const app=express()
const path=require('path')
const multer=require('multer')
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        if(file.mimetype.startsWith('image')){

            return cb(null,'./profilepic/')
        }
        if(path.extname(file.originalname)==".pdf"){
            return cb(null,'./resume/')
        }
        return cb(null,'./upload/')
    },
    filename:(req,file,cb)=>{
        
        return cb(null,file.originalname)
    }
})
const upload=multer({
    // dest:'./upload/'
    storage:storage,
    fileFilter:(req,file,cb)=>{
        

    }
});
app.use(express.urlencoded({extended:true}))
const admin=require('./Routes/admin')
const user=require('./Routes/user')
app.use('/admin',admin)
app.use('/user',user)
app.get('/',(req,res)=>{
    res.sendFile('index.html',{root:'.'})
})
app.post('/filedata',upload.single("file"),(req,res)=>{
    console.log(req.file);
    const formdata=req.body
    console.log(formdata);
    
    
    res.send("File Uploaded")
})
// app.post('/filedata',upload.array("file"),(req,res)=>{
//     res.send("File Uploaded")
// })
// app.post('/filedata',upload.fields([{name:'file',maxCount:1},{name:'file1',maxCount:1}]),(req,res)=>{
//     res.send("File Uploaded")
// })

app.listen(3000,(err)=>{
    if(err){
        return new Error(err.message)
    }
    console.log("http://localhost:3000");
    
})