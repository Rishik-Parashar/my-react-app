// import {useEffect, useState } from "react";
// // import {Link, useNavigate} from "react-router-dom";
// import axios from "axios";
// import { useParams } from "react-router-dom";
// // import Userview from "./UserView";



// const Singleproduct = () => {

//   let [category,setcategory]=useState("");
//   let[resturant,setresturant]=useState("");
//   let[name,setname]=useState("");
//   let[price,setprice]=useState("");
//   let[rating,setrating]=useState("");
//   let[quantity,setquantity]=useState("");
//   let[description,setdescribtion]=useState("");
//   let[thumbnail,setthumbnail]=useState("");

//   let param = useParams()
//   console.log(param.id);
//   useEffect(()=>{
//       axios.get(`http://localhost:2708/PRODUCT/${param.id}`)
//   .then((res)=>{
//       setcategory(res.data.category)
//       setthumbnail(res.data.thumbnail)
//       setcategory(res.data.category)
//       setname(res.data.name)
//       setresturant(res.data.resturant)
//       setprice(res.data.price)
//       setquantity(res.data.quantity)
//       setrating(res.data.rating)
//       setdescribtion(res.data.description)
//     })
//     .catch((err)=>{
//       console.log(err);
//     })
//   },[])
//    let data = {name,category,resturant,price,quantity,description,rating,thumbnail}

//    let addtocart = (e) => {
//       e.preventDefault();
//       axios.put(`http://localhost:2708/CART/${param.id}`,data)
//       .then((response) =>{
//           alert("Data Updated Sucessfully")
//       })
//       .catch((err)=>{
//           alert("Error In Updating DAta")
//       })
//    }

//   return ( 
//       <div className="edititem">
//         {/* <UserView>addtocart<Userview/> */}
//        <form onSubmit={addtocart}>
//           {/* <label>
//               Category: <select required value={category} onChange={(e)=>{setcategory(e.target.value)}}>
//                   <option></option>
//                   <option>Startus</option>
//                   <option>Combo</option>
//                   <option>Main-Course</option>
//                   <option>Bread</option>
//                   <option>Rice</option>
//                   <option>Snacks</option>
//                   <option>Deserts</option>
//                   <option>Bevrages</option>
//               </select>
//           </label>
//           <br />
//           <label>
//               Resturant Name: <input required value={resturant} onChange={(e)=>{setresturant(e.target.value)}} type="text" placeholder="Enter Resturant Name"/>
//           </label>
//           <br />
//           <label>
//               Dish Name: <input required value={name} onChange={(e)=>{setname(e.target.value)}}type="text" placeholder="Enter Dish Name"/>
//           </label>
//           <br /> 
//           <label>
//              Price: <input required value={price} onChange={(e)=>{setprice(e.target.value)}}type="text" placeholder="Enter Price"/>
//           </label>
//           <br /> 
//           <label>
//               Quantity: <input required value={quantity} onChange={(e)=>{setquantity(e.target.value)}}type="number"/>
//           </label>
//           <br />
//           <label>
//              Description : <textarea required value={description} onChange={(e)=>{setdescribtion(e.target.value)}} cols="30" placeholder="Enter the recipie"/>
//           </label>
//           <br />
//           <label>
//               Thumbnail: <input required value={thumbnail} onChange={(e)=>{setthumbnail(e.target.value)}} type="text" placeholder="Enter Image URL"/>
//           </label>
//           <br />
//           <label>
//               Ratings: <input required value={rating} onChange={(e)=>{setrating(e.target.value)}} type="number"/>
//           </label>
//           <br /> */}
//           {/* <button>add Dish</button> */}
//        </form>
//       </div>
//     );
//   }
// export default Singleproduct;