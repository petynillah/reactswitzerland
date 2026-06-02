import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import Aboutpage from './pages/Aboutpage'
import Contactus from './pages/Contactus'
import Footer from './components/Footer'



function App() {
  return(
    <BrowserRouter>
      {/*navigation bar is visible in all the pages*/}
    <Navbar/>

      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/about" element={<Aboutpage/>} />
        <Route path="/contact" element={<Contactus/>} />

      </Routes>
      <Footer/>
    </BrowserRouter>
  )

}

export default App
