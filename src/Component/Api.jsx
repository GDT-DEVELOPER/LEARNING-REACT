import { useState, useEffect} from "react";

function UsersTable() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
            setUsers(data)
            setLoading(false)
        })
    },[])

    if (loading) return <p>Loading...</p>;
    return (
        <div className="container mt-4">
            <h2 className="">User List</h2>
            <table className="table-dark">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>City</th>
                </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id}>
                              <td>{u.name}</td>   
                              <td>{u.email}</td>   
                              <td>{u.address.city}</td>   
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default UsersTable;