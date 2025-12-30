import './Register.css'

export function Register(){
    return(
        <>
        <div className="center">
        <form className="card">
            <h1>REGISTER</h1>
            <label htmlFor="name">NAME</label>
            <input type="text" id="name" placeholder="Full Name" />
            <label htmlFor="username">USERNAME</label>
            <input type="text" id="username" placeholder="User Name" />
            <label htmlFor="email">EMAIL</label>
            <input type="email" id="email" placeholder="Email" />
            <label htmlFor="password">PASSWORD</label>
            <input id="password" type="password" placeholder="Password" />
            <label htmlFor="confirmPassword">CONFIRM PASSWORD</label>
            <input id="confirmPassword" type="password" placeholder="Confirm Password" />
            <label htmlFor="role">SELECT ROLE</label>
            <select id="role">
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="customer">Customer</option>
                <option value="support">Support</option>
            </select>

            <button onclick="register()">REGISTER</button>
            <p>Already have an account? <a href="login1.html">Login</a></p>


        </form>
    </div>
    </>
    );
}