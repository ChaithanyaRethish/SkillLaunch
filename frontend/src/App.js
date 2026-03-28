import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import ProviderDashboard from './pages/ProviderDashboard';
import LearnerDashboard from './pages/LearnerDashboard';
import Chatbot from './components/Chatbot';

const Protected = ({ element, roles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to='/login' />;
  if (roles && !roles.includes(user.role)) return <Navigate to='/login' />;
  return element;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/admin' element={<Protected element={<AdminDashboard />} roles={['Admin']} />} />
          <Route path='/provider' element={<Protected element={<ProviderDashboard />} roles={['ContentProvider']} />} />
          <Route path='/learner' element={<Protected element={<LearnerDashboard />} roles={['Learner']} />} />
          <Route path='*' element={<Navigate to='/login' />} />
        </Routes>
      </BrowserRouter>
      <Chatbot />
    </AuthProvider>
  );
}

export default App;