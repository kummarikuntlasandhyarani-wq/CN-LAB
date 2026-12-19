const http=require("http")
const server=http.createServer((req,res)=>{
    res.write("server created successfully")
    res.end()
})

server.listen(3000,()=>{
    console.log("server running successfully")
})