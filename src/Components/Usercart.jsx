import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "../styles/UserCart.css";


const UserCart = () => {

  const navigate = useNavigate();

  const location = useLocation();

  const params = useParams();


  const [cartItems, setCartItems] = useState([]);



  const userId =
    params.id ||
    location.state?.userId ||
    location.state?.param?.id;



  console.log("USER ID:", userId);



  const fetchCart = async () => {

    try {

      const res = await axios.get(
        "http://localhost:2708/CART"
      );


      const userCart = res.data.filter(
        (item) =>
          String(item.userId) === String(userId)
      );


      setCartItems(userCart);


    } catch (error) {

      console.log(
        "Cart Fetch Error:",
        error
      );

    }

  };





  useEffect(() => {

    fetchCart();

  }, [userId]);







  const deleteItem = async (id) => {

    try {

      await axios.delete(
        `http://localhost:2708/CART/${id}`
      );


      fetchCart();


    } catch (error) {

      console.log(error);

    }

  };









  const updateQuantity = async (item, change) => {


    const newQuantity =
      item.quantity + change;



    if (newQuantity < 1) {

      deleteItem(item.id);

      return;

    }



    try {

      await axios.patch(

        `http://localhost:2708/CART/${item.id}`,

        {
          quantity: newQuantity
        }

      );


      fetchCart();


    } catch (error) {

      console.log(error);

    }

  };









  const total = cartItems

    .reduce(
      (sum, item) =>
        sum + item.price * item.quantity,
      0
    )

    .toFixed(2);









  return (

    <div className="usercart-page">


      <h2>
        Your Cart
      </h2>





      {
        cartItems.length === 0 ?


        (

          <p>
            Your cart is empty.
          </p>

        )



        :



        (

          <>


          <div className="cart-list">


          {
            cartItems.map((item) => (


              <div
                className="cart-item"
                key={item.id}
              >



                <img
                  src={item.thumbnail}
                  alt={item.name}
                />




                <div className="cart-details">


                  <h4>
                    {item.name}
                  </h4>




                  <p>
                    Price: ${item.price}
                  </p>





                  <div className="quantity-controls">


                    <button
                      onClick={() =>
                        updateQuantity(item, -1)
                      }
                    >
                      -
                    </button>





                    <span>
                      {item.quantity}
                    </span>





                    <button
                      onClick={() =>
                        updateQuantity(item, 1)
                      }
                    >
                      +
                    </button>


                  </div>






                  <button

                    className="delete-button"

                    onClick={() =>
                      deleteItem(item.id)
                    }

                  >

                    Remove

                  </button>




                </div>




              </div>


            ))

          }



          </div>






          <div className="cart-total">


            <h3>
              Total: ${total}
            </h3>


          </div>







          <div className="proceed">


            <button

              onClick={() =>
                navigate("/Finalpage")
              }

            >

              Proceed to pay

            </button>



          </div>





          </>

        )

      }



    </div>

  );

};



export default UserCart;