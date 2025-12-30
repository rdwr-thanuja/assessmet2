import './Login.css'

export function Login() {
    return (
        <div className="center">
            <form className="card">
                <h1>LOG IN</h1>

                <label htmlFor="loginUsername">USERNAME</label>
                <input id="loginUsername" placeholder="Username" />
                <label htmlFor="loginPassword">PASSWORD</label>
                <input id="loginPassword" type="password" placeholder="Password" />

                <button onclick="login()">LOG IN</button>
                <p>No account? <a href="register1.html">Register</a></p>
            </form>
        </div>
    );

}