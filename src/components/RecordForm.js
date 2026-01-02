import { useState } from "react";
import './RecordForm.css'

export function RecordForm({records,onSave,onCancel}){
    const [form, setForm]=useState(
        records || {
            id:Date.now(),
            name:"",
            email:"",
            username:"",
            issue:"",
            status:"",
            role:""
        }
    );

    return(
        <div className="modal">
                    <div className="modal-content">
                        <h1 id="formTitle">Add Record</h1>

                        <input placeholder="Name" value={form.name}
                            onChange={e=>setForm({...form, name:e.target.value})}/>
                        <input  placeholder="Email" value={form.email}
                            onChange={e=>setForm({...form,email:e.target.value})} />
                        <input placeholder="Username" value={form.username}
                            onChange={e=>setForm({...form,username:e.target.value})} />
                        <input placeholder="Issue" value={form.issue}
                            onChange={e=>setForm({...form,issue:e.target.value})} />
                        <input placeholder="Status" value={form.status}
                            onChange={e=>setForm({...form,status:e.target.value})} />
                        <input placeholder="Role" value={form.role}
                            onChange={e=>setForm({...form,role:e.target.value})} />

                        <button className="save-edit-btn" onClick={()=>onSave(form)}>Save</button>
                        <button className="save-edit-btn" onClick={onCancel}>Cancel</button>
                    </div>
                </div>

    );
}