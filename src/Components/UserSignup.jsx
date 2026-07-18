import {useState } from "react";
import '../styles/UserSignup.css'
import axios from "axios";
//cd src >npx json-server --watch database/data.json --port 1000

const UserSignup = () => {

    let [name,setname] = useState("")
    let [email,setemail] = useState("")
    let [password,setpassword] = useState("")
    let [phone,setphone] = useState("")
    let [profile,setprofile] = useState("")

    let users = {name,email,password,phone,profile}
    let addUsers = (e) => {
    e.preventDefault();
    axios.post('http://localhost:1212/USER',users)
    .then((res)=>{
      console.log(res);
      alert("User added Sucessfully (currently added to local .json file) ")
    })
    .catch((err)=>{
      console.log(err);
      alert("error adding data")
    })
  }
    return (
      <body className="UserSignupbody">
       <div className="UserSignup">
         <h1>USER-SIGN UP</h1>
         <form onSubmit={addUsers}>
          <label>
           User-Name : <input required type="text" value={name} onChange={(x)=>{setname(x.target.value)}} placeholder="Enter Name" />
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
 
export default UserSignup;

// fetch("http://localhost:1212/Admin",{
//       method:"POST",
//       headers : {"content-type":"application/json"},
//       body: JSON.stringify(users)
//     })
//     .then((res)=>{
//       console.log(res);
//       alert("User Added Sucessfully")
//     })
//     .catch((err)=>{
//       alert("Invalid Data")
//     })