import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import About from "./Components/About"
import Services from "./Components/Services";
import Travels from "./Components/Travels";
import Packages from "./Components/Packages";
import Features from "./Components/Features";
import Footer from "./Components/Footer";

function App(){
  return(
    <div>
      <Navbar/>
      <Hero/>
      <About/>
       <Services/>
        <Travels/>
      <Packages/>
      <Features/>
        <Footer/>
        
    </div>
  )
}
 export default App;