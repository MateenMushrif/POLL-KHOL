// import { useState } from 'react'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Host from './Host'
import Client from './Client'
import Welcome from './Welcome'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Welcome />} />
          <Route path='/host' element={<Host />} />
          <Route path='/client' element={<Client />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App


// const Root = () => {
//   const isAuthenticated = !!localStorage.getItem("token");
//   console.log("User is authenticated:", isAuthenticated);

//   return isAuthenticated ? (
//     <Navigate to={'/login'} />
//   ) : (
//     <Navigate to={'/dashboard'} />
//   )
// }