import LandingPage from "./Components/LandingPage";
import  AdminLogin  from "./Components/AdminLogin";
import  UserLogin  from "./Components/UserLogin";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import AdminSignup from "./Components/AdminSignup";
import UserSignup from "./Components/UserSignup";
import Adminhomepage from "./Components/Adminhomepage";
import Userhomepage from "./Components/Userhomepage"
import 'bootstrap/dist/css/bootstrap.min.css';
import Finalpage from "./Components/Finalpage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<LandingPage/>} />
        <Route path="/admin" element={<AdminLogin/>} />
        <Route path="/user" element={<UserLogin/>} />
        <Route path="/adminsignup" element={<AdminSignup/>} />
        <Route path="/Usersignup" element={<UserSignup/>} />
        <Route path="/Adminhomepage/*" element={<Adminhomepage/>} />
        <Route path="/Userhomepage/*"  element={<Userhomepage/>}/>
        <Route path="/Finalpage/*"  element={<Finalpage/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
