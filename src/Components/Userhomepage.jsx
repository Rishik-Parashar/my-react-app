import UserNavbar from "./UserNavbar";
import {Routes,Route  } from "react-router-dom";
import UserView from "./UserView";
import '../styles/Userhomepage.css'
import Userhome from "./Userhome";
import Usercart from "./Usercart";
// import Singleproduct from "./Singleproduct";



const Userhomepage = () => {
    return ( 
        <div>
            <UserNavbar/>
            <Routes>
            <Route path="/UserView" element={<UserView/>} />
            <Route path="/Userhome" element={<Userhome/>} />
            <Route path="/Usercart" element={<Usercart/>} />
            </Routes>
        </div>

     );
}
 
export default Userhomepage;