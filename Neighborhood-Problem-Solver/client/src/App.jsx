import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";


import Navbar from "./components/Navbar";

import Admin from "./pages/Admin";
import Home from "./pages/Home";
import Report from "./pages/Report";
import Issues from "./pages/Issues";
import Footer from "./components/Footer";



function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/admin" element={<Admin/>}/>

<Route path="/" element={<Home/>}/>

<Route path="/report" element={<Report/>}/>

<Route path="/issues" element={<Issues/>}/>

</Routes>

<Footer/>


</BrowserRouter>

)

}

export default App;