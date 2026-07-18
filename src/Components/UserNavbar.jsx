import { Link, useNavigate } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import '../styles/UserNavbar.css';

const UserNavbar = () => {
  const navigate = useNavigate();

  const handleLandingClick = (e) => {
    e.preventDefault(); // stop Link from auto-navigating
    if (window.confirm('Are you sure?')) {
      navigate('/'); // go to landing page
    }
    // else: do nothing (stay here)
  };

  return (
    <div className="UserNavbar">
      <div className="Logo">
        <h1>Food <span>Cart</span></h1>
      </div>
      <div className="options">
        <Link to="/Userhomepage/Userhome">Home</Link>
        <Link to="/Userhomepage/UserView">Dishes</Link>
        <Link to="/" onClick={handleLandingClick}>Landing</Link>
        <Link to="/Userhomepage/Usercart">
          Cart <ShoppingCartIcon/>
        </Link>
      </div>
    </div>
  );
};

export default UserNavbar;
