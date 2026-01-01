import './Profile.css'
import { Link } from 'react-router-dom';

export function Profile() {

  const user=JSON.parse(localStorage.getItem("currentUser"))

  return (
    <div className="center">

      <div className="card">
        <h1>Profile</h1>

        <p><strong>Name:</strong> <span id="pName"></span></p>
        <p><strong>Email:</strong> <span id="pEmail"></span></p>
        <p><strong>Username:</strong> <span id="pUsername"></span></p>
        <p><strong>Role:</strong> <span id="pRole"></span></p>

        <button id="backBtn"><Link to="/dashboard">Back to Dashboard</Link></button>
      </div>
    </div>
  );
}