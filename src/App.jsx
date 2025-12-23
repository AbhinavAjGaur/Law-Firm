import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import PracticeAreas from "./pages/PracticeAreas"
import Lawyers from "./pages/Lawyers"
import Contact from "./pages/Contact"
import Layout from "./components/common/Layout"

function App() {

  return (
    <BrowserRouter>
      <Routes>
       <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/practice-areas" element={<PracticeAreas/>}/>
        <Route path="/lawyers" element={<Lawyers/>}/>
        <Route path="/contact" element={<Contact/>}/>
       </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
