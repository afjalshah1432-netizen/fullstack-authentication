import student from "../assets/student1.jpg"
import fees from "../assets/fees (2).jpg"
import due from "../assets/due.jpg"
import "../styles/dash.css"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"
function Dash() {
  
  const [user,setUser]=useState({});
  useEffect(()=>{
    const getData=async()=>{
      try{
        const res=await axios.get(`http://localhost:5000/api/student/dash?limit=5&page=1&city=navsari&search=a`);
        console.log(res.data);
        setUser(res.data);
      }
      catch(err){
        console.log(err);
        console.log(err.message)
      }
    }
    getData();
  },[])
  return (
    <div className="dash-container">
      <div className="dash-cards">
        <div className="card">
          <img src={student} alt="" />
          <p>total student:{user.totalStudent}</p>
          <button><Link to="/students" className="a">see students</Link></button>
        </div>
        <div className="card">
          <img src={fees} alt="" />
          <p>pending fees:{user.totalFees}</p>
          <button><Link to="/students" className="a">see students</Link></button>
        </div>
        <div className="card">
          <img src={due} alt="" />
          <p>total student:{user.totalDues}</p>
          <button><Link to="/students" className="a">see students</Link></button>
        </div>
        
      </div>
    </div>
  )
}

export default Dash
