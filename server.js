const express = require("express");
let server = express();

server.get("/",(req,res)=>{
    res.json("Hello world");
});
server.get("/health",(req,res)=>{
    res.json("OK...Server is up and running");
});
server.get("/index",(request,response)=>{
    response.sendFile("./index.html",{root:__dirname});
});
server.get("/booking",(request,response)=>{
    response.sendFile("./booking.html",{root:__dirname});
});


server.get("/menu",(request,response)=>{
    response.sendFile("./menu.html",{root:__dirname});
});
server.get("/contact",(request,response)=>{
    response.sendFile("./contact.html",{root:__dirname});
});
server.get("/rating",(request,response)=>{
    response.sendFile("./rating.html",{root:__dirname});
});
server.get("/rooms",(request,response)=>{
    response.sendFile("./rooms.html",{root:__dirname});
});
server.listen(5000,()=>{
   console.log("Server is running on port 5000");
});