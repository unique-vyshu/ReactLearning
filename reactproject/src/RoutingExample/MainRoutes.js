import { BrowserRouter, Routes,Route } from "react-router-dom"
import { Home } from "./Home"
import { AboutUs } from "./AboutUs"
import { ContactUs } from "./ContactUs"
import { NavBarLinkItems } from "./NavBarLinkItems"

const MainRoutes=()=>{
    return(
        <BrowserRouter>
        <NavBarLinkItems/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/home" element={<Home/>}/>
            <Route path="/aboutus" element={<AboutUs/>}/>
            <Route path="/contactus" element={<ContactUs/>}/>

        </Routes>
        </BrowserRouter>
    )
}

export {MainRoutes}