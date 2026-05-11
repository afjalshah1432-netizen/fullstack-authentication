import axios from "axios";
import { useEffect, useState } from "react";
import "../styles/portal.css"

function Portal() {
  const token=localStorage.getItem("token");
  const [user,setUser]=useState({});
  useEffect(()=>{
    const getData=async()=>{
      try{
        const res=await axios.get("http://localhost:5000/api/student/portal",{
          headers:{
            "Authorization":`Bearer ${token}`
          }
        });
        console.log(res.data);
        setUser(res.data);
      }
      catch(err){
        console.log(err);
        console.log(err.message);
      }
    }
    getData();
  },[])
  return (
    <div className="portal-conatiner">
      <div className="portal-data">
        
        <ul>
          <h1>{user.name}'s info</h1>
          <li>name:{user.name}</li>
          <li>email:{user.email}</li>
          <li>city:{user.city}</li>
          <li>fees:{user.fees}</li>
          <li>due feees:{user.dueFees}</li>
          <li>total fees:60000</li>
        </ul>
        <img src={`http://localhost:5000/${user.profilePicPath}`} alt="image" />
      </div>
    </div>
  )
}

export default Portal
