import {useState, useEffect} from "react";
import '../styles/UserLogin.css'
import {Link,useNavigate} from "react-router-dom";
import axios from "axios";


const UserLogin = () => {
let [uname,setuname] = useState("");
let [password,setpassword] = useState("");
let [user,setuser] = useState([]);

let navigate = useNavigate();

useEffect(()=>{
  axios.get('http://localhost:2708/USER')
  .then((res)=> {
    console.log(res.data);
    setuser(res.data);
  })
  .catch((err)=> {
    console.log(err);
  })
},[])
function login(e) {
  let a =  false;
  e.preventDefault();
  user.map((x)=>{
   if (uname == x.email && password == x.password) {
     alert('Logged In Sucessfully')
     navigate('/Userhomepage/Userhome')
     a = true;
   }
  })
  if (a == false) {
   alert('Invalid Username or Password')
   
  }

}
    return (
      <body className="userbody">
       <div className="UserLogin">
         <h1>User-Login</h1>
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
          <p>Are you new to the page? <Link to="/usersignup">Sign-/Up Now</Link></p>
         </form>
        </div>
      </body>
      );
}
 
export default UserLogin;