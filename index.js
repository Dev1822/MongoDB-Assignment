const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json()); 

mongoose.connect("mongodb+srv://DevPatel:7990@cluster0.kyr2edx.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected Successfully"))
.catch((error) => console.log(`MongoDB Connection Failed: ${error}`));

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
},
{versionKey:false},
);

const User = mongoose.model("User", userSchema);

app.get("/", (req, res) => {
    res.send("Express server is running");
});

app.get("/users",async (req,res)=>{
    try{
        const data=await User.find({});
        res.json(data)
    }
    catch(error){
        res.status(500).json({error:error.message});
    }
})

app.get("/users/:name",async (req,res)=>{
    try{
        const data=await User.find({name:req.params.name});
        res.json(data)
    }
    catch(error){
        res.status(500).json({error:error.message});
    }
})

app.post("/users", async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

app.put("/users/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

app.patch("/users/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});