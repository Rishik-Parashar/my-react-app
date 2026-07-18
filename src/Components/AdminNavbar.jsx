import { Link } from "react-router-dom";
import '../styles/AdminNavbar.css'

const AdminNavbar = () => {
    return (  
        <div className="AdminNavbar">
          <div className="Logo">
                <h1>Food<span>Cart</span></h1>
          </div>
          <div className="options">
            <Link to="/Adminhomepage/AdminView"> View</Link>
            <Link to="/Adminhomepage/Adminaddproduct">Add Product</Link>
            <Link to="/Adminhomepage">Home</Link>
            <Link to="/">Landing</Link>


          </div>
        </div>
    );
}
 
export default AdminNavbar ;
