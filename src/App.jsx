import { Route, Routes } from "react-router-dom";
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Productslist from "./components/Productslist"
import Aboutus from "./components/Aboutus";
import Login from "./components/Login"





function App() {
  

  return (
    <>
    <Navbar />
    
    <main className="pt-18">
      
        <Routes>
          <Route path="/"         element={ <Home /> } />
          <Route path="/Products" element={ <Productslist /> } />
          <Route path="/aboutus"  element={ <Aboutus />} />
          <Route path="/login"    element={ <Login />} />
          

        </Routes>
       
 
    </main>
     <Footer />
  
    </>
  )
}

export default App;
