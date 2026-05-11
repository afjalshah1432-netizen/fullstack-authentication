
import { Link } from 'react-router-dom';
import "../styles/navbar.css"
function Navbar() {
  const role=localStorage.getItem("role");   
  return (
    <div className='navbar'>
      <div className="logo">
        fullstack-authentication
      </div>
      <div className="navdiv">
        <Link className="a" to="/register">register</Link>
        <Link className="a" to="/login">login</Link>
        {role==="student" && <Link className="a" to="/portal">portal</Link>}
        {role ==="admin" &&<Link className="a" to="/dash">dash</Link>}
      </div>
    </div>
  )
}

export default Navbar
