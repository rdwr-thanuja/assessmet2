import { useEffect, useState } from 'react';
import './Register.css'
import { Link, useNavigate } from 'react-router-dom';

export function Register() {

    const navigate=useNavigate();

    const [users, setUsers] = useState([])
    const [registerData, setRegisterData] = useState({
        id:"",
        name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: ""
    })

    useEffect(()=>{
        setUsers(JSON.parse(localStorage.getItem("users"))||[])
    },[])

    function register(e) {

        e.preventDefault()

        if (!registerData.name || !registerData.email || !registerData.username || !registerData.password || !registerData.confirmPassword || !registerData.role) {
            alert("All fields required");
            return;
        }
        if (registerData.password !== registerData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        if (users.find(u => u.username === registerData.username)) {
            alert("Username already exists");
            return;
        }

        const updatedRegData={...registerData,id:Date.now()}
        setRegisterData(updatedRegData)

        const updatedUsers=[...users];

        updatedUsers.push(updatedRegData);
        setUsers(updatedUsers)
        localStorage.setItem("users",JSON.stringify(updatedUsers));

        navigate('/login');

    }

    return (
        <>
            <div className="center">
                <form className="card" onSubmit={register}>
                    <h1>REGISTER</h1>
                    <label htmlFor="name">NAME</label>
                    <input type="text" id="name" placeholder="Full Name" value={registerData.name} onChange={e => setRegisterData({ ...registerData, name: e.target.value })} />

                    <label htmlFor="username">USERNAME</label>
                    <input type="text" id="username" placeholder="User Name" value={registerData.username} onChange={e => setRegisterData({ ...registerData, username: e.target.value })} />

                    <label htmlFor="email">EMAIL</label>
                    <input type="email" id="email" placeholder="Email" value={registerData.email} onChange={e => setRegisterData({ ...registerData, email: e.target.value })} />

                    <label htmlFor="password">PASSWORD</label>
                    <input id="password" type="password" placeholder="Password" value={registerData.password} onChange={e => setRegisterData({ ...registerData, password: e.target.value })} />

                    <label htmlFor="confirmPassword">CONFIRM PASSWORD</label>
                    <input id="confirmPassword" type="password" placeholder="Confirm Password" value={registerData.confirmPassword} onChange={e => setRegisterData({ ...registerData, confirmPassword: e.target.value })} />

                    <label htmlFor="role">SELECT ROLE</label>
                    <select id="role" value={registerData.role} onChange={e => setRegisterData({ ...registerData, role: e.target.value })}>
                        <option value="">Select Role</option>
                        <option value="admin">Admin</option>
                        <option value="customer">Customer</option>
                        <option value="support">Support</option>
                    </select>

                    <button type='submit'>REGISTER</button>
                    <p>Already have an account? <Link to="/login">Login</Link></p>


                </form>
            </div>
        </>
    );
}