import { useState } from 'react'
import { Route,Routes,BrowserRouter as Router } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './components/context/AuthContext'
import LogIn from './components/LogIn'
import SignUp from './components/SignUp'
import NotAuthorised from './components/NotAuthorised'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/context/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './components/admin/AdminDashboard'
import RegisterStudents from './components/admin/RegisterStudents'
import RegisterContribution from './components/admin/RegisterContribution'
import ViewStudents from './components/admin/ViewStudents'
import ViewContributions from './components/admin/ViewContributions'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <AuthProvider>
          <Routes>
            {/* Admin Routes */}
            <Route path='/admin-dashboard' element={
              <ProtectedRoute>
                <AdminLayout/>
              </ProtectedRoute>
            }>
              <Route path='' element={<AdminDashboard/>}/>
              <Route path='register-student' element={<RegisterStudents/>}/>
              <Route path='register-contribution' element={<RegisterContribution/>}/>
              <Route path='view-student' element={<ViewStudents/>}/>
              <Route path='view-contribution' element={<ViewContributions/>}/>

            </Route>

            <Route path='/' element={<LogIn/>}/>
            <Route path='/login' element={<LogIn/>}/>
            <Route path='/signup' element={<SignUp/>}/>
            <Route path='/not-authorised' element={<NotAuthorised/>}/>
            <Route path='/*' element={<NotFound/>}/>
          </Routes>
        </AuthProvider>
      </Router>
    </>
  )
}

export default App
