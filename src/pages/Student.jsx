import React, { useState ,useEffect} from 'react'
import "../styles/students.css"
import axios from 'axios';
function Student() {
    const [user,setUser]=useState([]);
  useEffect(()=>{
    const getData=async()=>{
      try{
        const res=await axios.get(`http://localhost:5000/api/student/dash-data`);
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
    <div className='student-container'>
      <div className="student-data">
        <h1>students data</h1>
        <table>
           <thead><tr>
                <th>name</th>
                <th>email</th>
                <th>city</th>
                <th>total fees</th>
                <th>payment</th>
                <th>due payment</th>
                <th>payment status</th>
            </tr>
            </thead>
            <tbody>{user.map((ele,index)=>(<tr key={index}>
                <td>{ele.name}</td>
                <td>{ele.email}</td>
                <td>{ele.city}</td>
                <td>60,000</td>
                <td>{ele.fees}</td>
                <td>{ele.dueFees}</td>
                <td className='status'>{ele.dueFees===0?"done":"pending"}</td>
            </tr>))}
            </tbody>
        </table>
      </div>
    </div>
  )
}

export default Student
