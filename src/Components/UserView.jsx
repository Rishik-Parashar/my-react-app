import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/UserView.css";
import StarIcon from "@mui/icons-material/Star";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";


const UserView = () => {

  const [data, setData] = useState([]);

  const navigate = useNavigate();

  const param = useParams();


  useEffect(() => {

    axios
      .get("http://localhost:2708/PRODUCT")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);



  const addtocart = async (product) => {

    try {

      const existing = await axios.get(
        `http://localhost:2708/CART?userId=${param.id}&productId=${product.id}`
      );


      if(existing.data.length > 0){

        alert("This dish is already in your cart");
        return;

      }



      const payload = {

        userId: param.id,

        productId: product.id,

        name: product.name,

        price: product.price,

        thumbnail: product.thumbnail,

        quantity: 1

      };



      await axios.post(
        "http://localhost:2708/CART",
        payload
      );


      alert("Added to cart");


      // send user id to cart page
      navigate("/Userhomepage/UserCart", {

        state:{
          userId:param.id
        }

      });



    }
    catch(err){

      console.log("Cart Error:",err);

    }


  };




  return (

    <div className="userviewpage">


      {
        data.map((x)=>(


          <div 
          className="displayproducts"
          key={x.id}
          >


            <div className="Head">

              <img 
              src={x.thumbnail}
              alt="food"
              />

              <h1>
                {x.resturant}
              </h1>

            </div>



            <h5>
              {x.name}
            </h5>




            <div className="rate">

              <b>
                <StarIcon/>
                {x.rating} - Stars
              </b>

            </div>




            <div className="price">

              <strike>
                <h3>
                  MRP: ${x.price}/-
                </h3>
              </strike>


              <span>
                ${(x.price - x.price*20/100).toFixed(2)}
              </span>


            </div>





            <div className="icon">

              <AddShoppingCartIcon

              onClick={()=>addtocart(x)}

              />

            </div>



          </div>



        ))
      }



    </div>

  );

};


export default UserView;