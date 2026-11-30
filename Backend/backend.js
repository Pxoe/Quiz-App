const http = require('http')
const fs = require('fs')

const mongoose = require('mongoose')

const server = http.createServer(async (req,res) =>{

    if(req.url =='/register'){
        fs.readFile('./register.html', (err, fileContent)=>{
            res.writeHead(200, {'Content-Type': 'text/html'})
            res.end(fileContent)
        })

    }

    if(req.url == '/styles.css'){
        fs.readFile('./styles.css', (err, fileContent)=>{
            if(err){
                res.writeHead(404, {'Content-Type': 'text/plain'})
                res.end('Stylesheet not found')
                return
            }
            res.writeHead(200, {'Content-Type': 'text/css'})
            res.end(fileContent)
        })
    }
    

    if(req.url == '/login'){
        fs.readFile('login.html', (err,fileContent)=>{
            res.writeHead(200, {'content-type': 'text/html'})
            res.end(fileContent)
    })
    }

    if(req.url=='/leaderboard'){
        fs.readFile('./leaderboard.html', (err, fileContent)=>{
        res.writeHead(200, {"content-type": 'text/html'})
        res.end(fileContent)
        })  
    }
})


server.listen(5000, ()=>{
    console.log("Server is runnning in port 5000")
})

mongoose.connect("mongodb://localhost/registration").then(() =>{
    console.log('connected')
})

.catch((err)=>{
    console.error("Connection error", err);
})

const UserSchema = new mongoose.Schema({
    username: String ,
    password: String,
    email: String, 

})

module.exports = mongoose.model("data", UserSchema)



