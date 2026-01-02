import axios from "axios";
import React, { useEffect, useState } from "react";
import { data } from "react-router";
import { Link} from 'react-router'



const UserProfile = () =>{
   let [user , setUser] = useState({})
   useEffect(()=>{
   async function getData() {
       let data = await axios.get('https://dummyjson.com/auth/me',{
         headers :{
            Authorization : `Bearer ${localStorage.getItem("token")}`
         }
       })
      console.log(data);
      setUser(data.data)
   }
   getData()
   }, [])
return(
<>
<div className="container">
   <div className="card mx-auto mt-5 " style={{width:"23rem"}}>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvnE0dCH0WY4fwAwkki7FypUvihOplX__WQDXZOSvUU1Zb04EnKbToepSXiKIjUI5mBA4&usqp=CAU" className="card-img-top object-fit-cover" alt="..." style={{height:"200px",objectPosition:"top"}}/>
          <div className="card-body">
          <h5 className="card-title">userName : {user.firstName}</h5>
          <h5 className="card-text">LastName: {user.lastName}</h5>
          <h5 className="card-text">userEmail : {user.email}</h5>
          <h5 className="card-text">Age  : {user.age}</h5>
          <h5 className="card-text"> Id : {user.id}</h5>
          <h5 className="card-text">userPhone : {user.phone}</h5>
          <h5 className="card-text">University : {user.university}</h5>
          <h5 className="card-text">  Height : {user.height}</h5>
          
          <Link to="/" className="btn btn-primary">return to home </Link>
         </div>
</div>
</div>

</>

 )
}

export default UserProfile
