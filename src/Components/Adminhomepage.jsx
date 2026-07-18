import AdminNavbar from "./AdminNavbar";
import {Routes,Route  } from "react-router-dom";
import AdminView from "./AdminView";
import Adminaddproduct from "./Adminaddproduct";
import AdminEditproducts from "./AdminEditproducts";
const Adminhomepage = () => {
    return ( 
        <div>
            <AdminNavbar/>
            <Routes>
            <Route path="/AdminView" element={<AdminView/>} />
            <Route path="/Adminaddproduct" element={<Adminaddproduct/>} />
            <Route path="/AdminEditproducts/:id" element={<AdminEditproducts/>}/>
            </Routes>

        </div>
     );
}
 
export default Adminhomepage;