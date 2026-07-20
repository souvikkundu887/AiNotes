import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from './pages/Home'
import Auth from './pages/Auth'
import History from "./pages/History";
import Pricing from "./pages/pricing";
import Notes from "./pages/Notes";
import { getCurrentUser } from "./services/api";
import { useDispatch, useSelector } from "react-redux";
import PaymentSucess from "./pages/payment-succes";
import PaymentFailed from "./pages/payment-failed";

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    getCurrentUser(dispatch)
  }, [dispatch])

  const { userData } = useSelector((state) => state.user)


  return (
    <Routes>
      <Route path='/' element={userData ? <Home /> : <Navigate to="/auth" />} />
      <Route path='/auth' element={userData ? <Navigate to={"/"}></Navigate> : <Auth />} />
      <Route path='/history' element={userData ? <History /> : <Navigate to="/auth" />} />
      <Route path='/pricing' element={userData ? <Pricing /> : <Navigate to="/auth" />} />
      <Route path='/notes' element={userData ? <Notes /> : <Navigate to="/auth" />} />
      <Route path='/payment-success' element={<PaymentSucess />} />
      <Route path='/payment-failed' element={<PaymentFailed />} />



    </Routes>
  )
}

export default App; 