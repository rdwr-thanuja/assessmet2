import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RecordItem } from './RecordItem';
import { RecordForm } from './RecordForm';
import { AuthContext } from '../context/AuthContext';
import './Dashboard.css'

export function Dashboard() {

    const navigate = useNavigate();
    const {user,logout}=useContext(AuthContext);

    const [records, setRecords] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editIndex, setEditIndex] = useState(null)


    useEffect(() => {
        if (!user) {
            navigate("/login", {replace:true});
            return;
        }
        setRecords(JSON.parse(localStorage.getItem("records")) || [])
    }, [user,navigate]);


    function handlelogout() {
        logout()
        navigate("/login", {replace:true})

    }


    function deleteRecord(index) {
        let updatedRecord = records.filter((value, i) => i !== index);
        setRecords(updatedRecord)
        localStorage.setItem("records", JSON.stringify(updatedRecord));
    }

    function saveRecord(form) {
        const updated = [...records];

        if (editIndex !== null) {
            updated[editIndex] = form;
        } else {
            updated.push(form)
        }

        setRecords(updated)
        localStorage.setItem("records", JSON.stringify(updated));
        setEditIndex(null)
        setShowForm(false)
    }

    if (!user) {
        return <p>Loading...</p>;
    }

    return (
        <>
            <header>
                <h1>DASHBOARD</h1>
                <div className="nav">
                    <button onClick={handlelogout} className='logout-btn'>Logout</button>
                    <button onClick={() => navigate("/profile")} className="profile-btn">Profile</button>
                </div>
            </header>

            <main>
                <h1 className="welcome">Welcome {user.role} </h1>
                {user.role !== "support" && (
                    <div className="btn-wrapper">
                        <button className="add-btn" onClick={() => setShowForm(true)}>+Add</button>
                    </div>
                )}

                <div className="table-wrapper">
                    <table>
                        <thead className="table-head">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Username</th>
                                <th>Issue</th>
                                <th>Status</th>
                                <th>Role</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-body">

                            {records.map((r, i) => {

                                if (user.role === "customer" && user.username !== r.username) return null;

                                return (
                                    <RecordItem
                                        key={r.id}
                                        record={r}
                                        index={i}
                                        user={user}
                                        onEdit={() => {
                                            setShowForm(true)
                                            setEditIndex(i)
                                        }}
                                        onDelete={() => deleteRecord(i)}
                                    />
                                )
                            })}
                        </tbody>
                    </table>
                </div>

                {showForm && (
                    <RecordForm
                        records={editIndex !== null ? records[editIndex] : null}
                        onSave={saveRecord}
                        onCancel={() => setShowForm(false)}
                    />
                )}




            </main>
        </>
    );
}