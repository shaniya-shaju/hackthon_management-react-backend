const express=require("express")
const cors=require("cors")
const mongoose=require("mongoose")

const app =express()
app.use(cors())   
app.use(express.json())


mongoose.connect("mongodb://shaniya:Secure123@ac-4wfxdro-shard-00-00.g3vrd2v.mongodb.net:27017,ac-4wfxdro-shard-00-01.g3vrd2v.mongodb.net:27017,ac-4wfxdro-shard-00-02.g3vrd2v.mongodb.net:27017/hackthondb?ssl=true&replicaSet=atlas-3b00x8-shard-0&authSource=admin&appName=Cluster0").then(
    () =>{
        console.log("mongodb connected")
    }
).catch((error) => {
    console.log(error)

})

const Hackthon=mongoose.model("Hackthon",new mongoose.Schema(
    {
        team_id : String,
        team_name : String,
        leader_name : String,
        leader_email: String,
        leader_phone: String,
        members_no: String,
        project_title: String,
        prblm_stmnt_track: String,
        tech_stack: String,
        mentor_name: String,
        registration_date: String,
        table_no: String


    }
))

app.get("/test",(request,response) => {
response.send("hello")
})

app.get("/view-hackthon",async(request,response) =>{
    const hackthons=await Hackthon.find()
    response.json(hackthons)
})

app.post("/add-hackthon",async(request,response) => {
    await  Hackthon.create(request.body)
    response.json({"Status":"Sucess"})

})
app.listen(3000, () =>{
    console.log("server started")
})