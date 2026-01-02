import './Profile.css'
import { Link } from 'react-router-dom';

export function Profile() {

  const user=JSON.parse(localStorage.getItem("currentUser"))

  return (
    <div className="center">

      <div className="card">
        <h1>Profile</h1>

        <p><strong>Name:</strong> <span id="pName">{user.name}</span></p>
        <p><strong>Email:</strong> <span id="pEmail">{user.email}</span></p>
        <p><strong>Username:</strong> <span id="pUsername">{user.username}</span></p>
        <p><strong>Role:</strong> <span id="pRole"></span>{user.role}</p>

        <button id="backBtn" className='profile-dashboard-btn'><Link to="/dashboard">Back to Dashboard</Link></button>
      </div>
    </div>
  );
}