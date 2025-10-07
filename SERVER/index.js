const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

let allUsers = [];

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ message: "Fill Data...!" });
  }

  res.json({ message: "checking...", email, password });
});

app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({ message: "Fill Data...!" });
  }

  const user = { name, email, password };
  allUsers.push(user);

  res.json({ message: "User Created...!", allUsers });
});

app.listen(8080, () => {
  console.log("✅ Server is running on port 8080...");
});

// const express =  require("express")

// const cors = require("cors")

// const app = express()
// app.use(express.json())
// app.use(cors())

// let allUsers = []

// app.post("/login",(req,res)=>{
//     const {email , password} = req.body

//     const user = {
//         email : email,
//         password : password
//     }

//     if (!email || !password) {
//         res.json({messege:"Fill Data...!"})
//     }
//     else{
//         res.json({messege:"checking...",email,password})
//     }
// })  

// app.post("/singup",(req,res)=>{
//     const {name ,email ,password} = req.body

//     const user ={
//         name : name,
//         email : email,
//         password : password
//     }

//     if(!name || !email || !password){
//         res.json({messege:"Fill Data...!"})
//     }
//     else{
//         allUsers.push(user)
//         res.json({messege:"user Created...!",allUsers})
//     }
// })

// app.listen(8080,()=>{
//     console.log("Server is Running....")
// }
// )
