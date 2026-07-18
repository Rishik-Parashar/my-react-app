import {useEffect, useState } from "react";
import '../styles/AdminLogin.css'
import {Link, useNavigate} from "react-router-dom";
import axios from "axios";


const AdminLogin = () => {
let [uname,setuname] = useState("");
let [password,setpassword] = useState("");
let [admin,setadmin] = useState([]);

let navigate = useNavigate();

useEffect(()=>{
  axios.get('http://localhost:2708/ADMIN')
  .then((res)=> {
    console.log(res.data);
    setadmin(res.data);
  })
  .catch((err)=> {
    console.log(err);
  })
},[])
function login(e) {
 let a =  false;
 e.preventDefault();
 admin.map((x)=>{
  if (uname == x.email && password == x.password) {
    alert('Logged In Sucessfully')
    navigate('/Adminhomepage')
    a = true;
  }
 })
 if (a == false) {
  alert('Invalid Username or Password')
  
 }
}
    return (
      <body className="adminbody">
       <div className="AdminLogin">
         <h1>Admin-Login</h1>
         <form>
          <label>
           UserName : <input type="text" value={uname} onChange={(x)=>{setuname(x.target.value)}} placeholder="Enter Username" />
          </label>
          <br />
          <label>
           Password : <input type="password" value={password} onChange={(x)=>{setpassword(x.target.value)}} placeholder="Enter Password" />
           <br />
           <button onClick={login}>Login</button>
          </label>
          <p>Are you new to the page? <Link to="/adminsignup">Sign-Up Now</Link></p>
         </form>
        </div>
      </body>
      );
}
 
export default AdminLogin;