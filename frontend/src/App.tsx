import { useState } from 'react'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Host from './Host'
import Client from './Client'
import Welcome from './Welcome'
import Desktop from '../components/hostComponents/Desktop'
import Lobby from '../components/hostComponents/Lobby'

interface Users {
  image?: string;
  name: string;
}

interface UserQuestions {
  image?: string;
  name: string;
}
function App() {
  const [users, setUsers] = useState<Users[]>([]);
  const [userQuestions, setUserQuestions] = useState<UserQuestions[]>([])

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Welcome />} />
          <Route path='/host' element={<Host users={users} userQuestions={userQuestions} />} />
          <Route path='/client' element={<Client setUsers={setUsers} setUserQuestions={setUserQuestions} />} />
          {/* <Route path='/host/lobby' element={<Lobby />} />
          <Route path='/host/game' element={<Desktop />} /> */}
          <Route
            path="*"
            element={<h2 className="text-xl">Invalid route. Try /host or /client</h2>}
          />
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