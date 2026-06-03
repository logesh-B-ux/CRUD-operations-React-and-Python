import React from 'react'
import Users from './Users'
import Department from './department'
import OSmaster from './OSmaster'
import Category from './category'
import Assetmaster from './assetmaster'
import Navbar from './Navbar/Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom';


function App() {
  return (
    <div>
       <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path='/' element={<Users/>}/>
                <Route path='/department' element={<Department/>}/>
                <Route path='/category' element={<Category/>}/>
                <Route path='/osmaster' element={<OSmaster/>}/>
                <Route path='/asset' element={<Assetmaster/>}/>
            </Routes>
       </BrowserRouter>
    </div>
  )
}

export default App