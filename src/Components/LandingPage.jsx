import {Link} from "react-router-dom";
import '../styles/LandingPage.css'
const LandingPage = () => {
    return ( 
        <div className="Landingpage">
            <div className="sub_lp">
         <div className="adminlogin">
         <Link to="/admin">
            <img id="i1" src="https://logos.textgiraffe.com/logos/logo-name/Admin-designstyle-kiddo-m.png" alt="" />
            <button className="adminbtn">Continue as Admin</button>
         </Link>
         </div>
         <div className="userlogin">
         <Link to="/user">
            <img id="i2" src="https://static.vecteezy.com/system/resources/previews/019/879/186/original/user-icon-on-transparent-background-free-png.png" alt="" />
            <button className="userbtn">Continue as User</button>
         </Link>
         </div>
            </div>
        </div>
     );
}
export default LandingPage;