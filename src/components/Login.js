import { useContext, useState } from 'react';
import './Login.css'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export function Login() {

    const navigate=useNavigate();
    const {login}=useContext(AuthContext);

    const [credentials, setCredentials] = useState({
        username: "",
        password: ""
    })

    function handlelogin(e) {

        e.preventDefault();
        let users = JSON.parse(localStorage.getItem("users")) || [];
        //console.log(users)

        const user = users.find(u => u.username === credentials.username && u.password === credentials.password);
        console.log(user)
        if (!user) {
            alert("Invalid credentials");
            //console.log("invalid")
            return;
        }

        login(user);

        navigate("/dashboard",{replace:true});



    }

    return (
        <div className="center">
            <form className="card" onSubmit={handlelogin}>
                <h1>LOG IN</h1>

                <label htmlFor="loginUsername">USERNAME</label>
                <input id="loginUsername" placeholder="Username" value={credentials.username} onChange={e => setCredentials({ ...credentials, username: e.target.value })} />
                <label htmlFor="loginPassword">PASSWORD</label>
                <input id="loginPassword" type="password" placeholder="Password" value={credentials.password} onChange={e => setCredentials({ ...credentials, password: e.target.value })} />

                <button className='login-btn' type='submit'>LOG IN</button>
                <p>No account? <Link to="/">Register</Link></p>
            </form>
        </div>
    );

}