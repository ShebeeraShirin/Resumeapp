
import { Route, Routes } from 'react-router-dom'

import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Landingpage from './Pages/Landingpage'
import Resumegenerator from './Pages/Resumegenerator'
import Forms from './Pages/Forms'
import History from './Pages/History'
import Pnf from './Pages/Pnf'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<Landingpage/>} /> 
      <Route path='/resume-generator' element={<Resumegenerator/>}/> 
      <Route path='/form' element={<Forms/>}/> 
      <Route path='/history' element={<History/>}/> 
      <Route path='/*' element={<Pnf/>}/> 
    </Routes>
    <Footer/>
    
    </>
  )
}

export default App
