import { Navbar } from './Navbar/Navbar'
import { Carrusel } from './Carrusel/Carrusel'
import './App.css'
import { Degrade } from './Degrade/Degrade'
import { Celulares } from './Celulares/Celulares'
import { GridProductos } from './GridProductos/GridProductos'
import { CelularesSamsung } from './CelularesSamsung/CelularesSamsung'
import { Footer } from './Footer/Footer'
import { Comentarios } from './Comentarios/Comentarios'


function App() {


  return (
    <>
     <Navbar/>
     <Carrusel/>
     <GridProductos/>
     <Celulares/>
     <CelularesSamsung/>
     <Comentarios/>
     <Footer/>
    </>
  )
}

export default App
