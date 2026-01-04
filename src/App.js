import './App.css';
import { Register } from './components/Register';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Profile } from './components/Profile';
import { Routes, Route,BrowserRouter} from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';




function App() {



  return (
    <BrowserRouter>
    <AuthProvider> 
    <Routes>
      <Route index element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />

    </Routes>
    </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
