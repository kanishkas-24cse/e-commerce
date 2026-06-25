// import { createRoot } from 'react-dom/client'
// import './index.css'
// import {BrowserRouter, Routes, Route} from 'react-router-dom'
// import UseApi from './UseApi.jsx'
// import Home from './Home.jsx'
// import {Link} from 'react-router-dom'
// createRoot(document.getElementById('root')).render(
//   <>
//   <BrowserRouter>
//   <nav>
//     <Link to='/'>Home</Link>
//     <Link to='/fact'>Fact</Link>
//   </nav>
//   <Routes>
// <Route path='/fact' element={<UseApi/>}/>
// <Route path='/' element={<Home/>}/>
//     </Routes>
//     </BrowserRouter>
//   </>
// // )

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)