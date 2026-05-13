import express from "express"
import session from "express-session"
import fetch, { Headers, Blob, FormData} from 'node-fetch'
var app =express()
app.set("view engine", "ejs");
app.get("/", (req, res) =>{ 
    res.render("index")
})
app.use(express.urlencoded({
    extended: true
}))
app.use(express.static("public"))
app.listen(3000, ()=> { 
    console.log("running on port 3000")
})