import './RecordItem.css'

export function RecordItem({ record, index, user,onEdit,onDelete }) {
    return (
        <tr>
            <td>{record.id}</td>
            <td>{record.name}</td>
            <td>{record.email}</td>
            <td>{record.username}</td>
            <td>{record.issue}</td>
            <td>{record.status}</td>
            <td>{record.role}</td>
            <td>
                {(user.role==='admin' || user.role==="support") &&(
                    <button className='btn3' onClick={onEdit}>Edit</button>
                )}
                {(user.role==="admin" ||
                    (user.role==="customer" && record.username===user.username)) &&(
                        <button className='btn3' onClick={onDelete}>Delete</button>
                    )}
            </td>


        </tr>
    );
}