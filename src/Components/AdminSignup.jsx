import {useState } from "react";
import '../styles/AdminSignup.css'
import axios from "axios";
//cd src >npx json-server --watch database/data.json --port 1000

const AdminSignup = () => {
  
    let [name,setname] = useState("")
    let [email,setemail] = useState("")
    let [password,setpassword] = useState("")
    let [phone,setphone] = useState("")
    let [profile,setprofile] = useState("")

    let admins= {name,email,password,phone,profile}
    let addAdmin = () => {
    // e.preventDefault()
    axios.post('http://localhost:1212/ADMIN',admins)
    .then((res)=>{
      console.log(res);
      alert("Admin Added Sucessfully")
    })
    .catch((err)=>{
      console.log(err);
      alert("Invalid Data")
    })
  }
    return (
      <body className="adminsignupbody">
       <div className="AdminSignup">
         <h1>ADMIN-SIGN UP</h1>
         <form onSubmit={addAdmin}>
          <label>
           Admin-Name : <input required type="text" value={name} onChange={(x)=>{setname(x.target.value)}} placeholder="Enter Name" />
          </label>
          <br />
          <label>
           Email : <input required type="email" value={email} onChange={(x)=>{setemail(x.target.value)}} placeholder="Enter Email" />
          </label>
          <br />
          <label>
           Phone : <input required type="tel" value={phone} onChange={(x)=>{setphone(x.target.value)}} placeholder="Enter Phone-No" pattern="[0-9]{10}" />
          </label>
          <br />
          <label>
           Profile: <input required type="text" value={profile} onChange={(x)=>{setprofile(x.target.value)}} placeholder="Enter profile" />
          </label>
          <br />
          <label>
           Password : <input required type="password" value={password} onChange={(x)=>{setpassword(x.target.value)}} placeholder="Enter Password" />
           <br />
           <button>REGISTER</button>
          </label>
         </form>
        </div>
      </body>
      );
    }
 
export default AdminSignup;

// USING FETCH METHOD TO POST DATA FROM WEBSITE TO JSON FILE
// fetch("http://localhost:1212/Admin",{
//       method:"POST",
//       headers : {"content-type":"application/json"},
//       body: JSON.stringify(admins)
//     })
    // .then((res)=>{
    //   console.log(res);
    //   alert("Admin Added Sucessfully")
    // })
    // .catch((err)=>{
    //   alert("Invalid Data")
    // })