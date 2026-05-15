import { Routes ,Route} from "react-router-dom"
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import Portal from "./pages/Portal"
import Register from "./pages/Register"
import Dash from "./pages/Dash"
import ErrorPage from "./pages/ErrorPage"
import Student from "./pages/Student"
import Home from "./pages/Home"



function App() {
  
  return (
    <>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/portal" element={<Portal/>}/>
      <Route path="/dash" element={<Dash/>}/>
      <Route path="/students" element={<Student/>}/>
      <Route path="*" element={<ErrorPage/>}/>
      </Routes> 
    </>
  )
}

export default App
