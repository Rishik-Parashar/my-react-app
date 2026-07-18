import axios from 'axios';
import { useEffect, useState } from 'react';
import '../styles/AdminView.css'
import StarIcon from '@mui/icons-material/Star';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';

const AdminView = () => {
   let [data,setdata]=useState([])
   useEffect(()=>{
     axios.get('http://localhost:2708/PRODUCT')
     .then((res)=>{
       console.log("array 21",res.data);
       setdata(res.data)
     })
     .catch((err)=>{
       console.log(err);
     })
   },[])
 
     let removeDish=(id,name)=>{
       axios.delete(`http://localhost:2708/PRODUCT/${id}`)
       .then((res)=>{
         alert(name +" deleted successfully")
       })
       .catch((err)=>{
         alert("Data not found")
       },)
     }
     let navigate = useNavigate()
     function editproduct(id){
      navigate(`/Adminhomepage/AdminEditproducts/${id}`)
     }
 
 
    return ( 
      <div className="adminviewpage">
      {data.map((x)=>{
        return(
          <div className='displayproducts'>
           <div className='Head'>
            <img src={x.thumbnail} alt="img not found"/>
            <h1>{x.resturant}</h1>
           </div> 
            <h5>{x.name}</h5>
            <div className='rate'> 
              <b><StarIcon/>{x.rating}-Stars</b>
            </div>
            <div className='price'>
            <strike><h3>MRP:${x.price}/-</h3></strike>
            <span>${x.price -x.price *20/100}</span>
            </div>
            <div className='icon'>
            <EditIcon onClick={()=>{editproduct(x.id)}}/>
            <DeleteIcon onClick={()=>{removeDish(x.id,x.name)}}/>
            </div>
          </div>
        )
      })}
    </div>
);
}

 
export default AdminView;
