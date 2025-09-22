import { Route, Router, Routes } from "react-router-dom";
import Home from "./components/Home"
import Navbar from "./components/Navbar"


function App() {
  

  return (
    <>
    <Navbar />
    
    <main>
      <Router>
        <Routes>
          <Route path="/" element={ <Home /> } />

        </Routes>
      </Router>
    </main>

    <Footer />
    </>
  )
}

export default App;
