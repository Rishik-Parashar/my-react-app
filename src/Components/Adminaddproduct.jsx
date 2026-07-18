import { useState } from 'react';
import '../styles/Adminaddproduct.css'
import axios from "axios";

const Adminaddproduct = () => {
    let[category,setcategory]=useState("");
    let[resturant,setresturant]=useState("");
    let[name,setname]=useState("");
    let[price,setprice]=useState("");
    let[rating,setrating]=useState("");
    let[quantity,setquantity]=useState("");
    let[description,setdescribtion]=useState("");
    let[thumbnail,setthumbnail]=useState("");
let dish={category,resturant,name,price,rating,quantity,description,thumbnail}
let adddish= (e)=>{
    //  e.preventDefault()

    axios.post('http://localhost:2708/PRODUCT',dish)
    .then((res)=>{
      console.log(res);
      alert("Dish Added Sucessfully")
    })
    .catch((err)=>{
      console.log(err);
      alert("Error Adding Dish")
    })
}
    return (
        <div className="additem">
         <form onSubmit={adddish}>
            <label>
                Category: <select required value={category} onChange={(e)=>{setcategory(e.target.value)}}>
                    <option></option>
                    <option>Startus</option>
                    <option>Combo</option>
                    <option>Main-Course</option>
                    <option>Bread</option>
                    <option>Rice</option>
                    <option>Snacks</option>
                    <option>Deserts</option>
                    <option>Bevrages</option>
                </select>
            </label>
            <br />
            <label>
                Resturant Name: <input required value={resturant} onChange={(e)=>{setresturant(e.target.value)}} type="text" placeholder="Enter Resturant Name"/>
            </label>
            <br />
            <label>
                Dish Name: <input required value={name} onChange={(e)=>{setname(e.target.value)}}type="text" placeholder="Enter Dish Name"/>
            </label>
            <br /> 
            <label>
               Price: <input required value={price} onChange={(e)=>{setprice(e.target.value)}}type="text" placeholder="Enter Price"/>
            </label>
            <br /> 
            <label>
                Quantity: <input required value={quantity} onChange={(e)=>{setquantity(e.target.value)}}type="number"/>
            </label>
            <br />
            <label>
               Description : <textarea required value={description} onChange={(e)=>{setdescribtion(e.target.value)}} cols="30" placeholder="Enter the recipie"/>
            </label>
            <br />
            <label>
                Thumbnail: <input required value={thumbnail} onChange={(e)=>{setthumbnail(e.target.value)}} type="text" placeholder="Enter Image URL"/>
            </label>
            <br />
            <label>
                Ratings: <input required value={rating} onChange={(e)=>{setrating(e.target.value)}} type="number"/>
            </label>
            <br />
            <button>Add Dish</button>

         </form>
            
        </div>
      );
}
 
export default Adminaddproduct;