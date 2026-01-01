import './App.css';
import { Register } from './components/Register';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { Profile} from './components/Profile';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
    <Route index element={<Register />} />
    <Route path="/login" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} />

    </Routes>
  );
}

export default App;
