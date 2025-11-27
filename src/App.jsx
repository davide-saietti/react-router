import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Chisiamo from './Pages/Chisiamo'
import Prodotto from './Pages/Prodotto'
import Layout from './Layoyts/Layout'
import DettagliProdotto from './Pages/DettagliProdotto'

function App() {
  
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
       <Route path='/' element={<Home/>} />
       <Route path='/chisiamo' element={<Chisiamo/>} />
       <Route path='/prodotto' element={<Prodotto/>} />
       <Route path='*' element={<h2>Ooops! Pagina non trovata</h2>}></Route>
       <Route path='/prodotto/:id' element={<DettagliProdotto/>}></Route>
      </Route>
    </Routes>
    
    </BrowserRouter>
    </>
  )
}

export default App
