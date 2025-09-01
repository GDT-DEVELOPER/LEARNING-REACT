import Blog from '../component/Blog'

import Greet from '../component/Greet'
import UsersTable from '../component/Api'
import { ListGroup } from "react-bootstrap";

const About = () => {

    const users = [
    { id: 1, name: "Dan" },
    { id: 2, name: "Sarah" },
    { id: 3, name: "Mike" },
  ];

  return (
    <div>
     <Blog />
     <Greet />
     <UsersTable />
    
        <div className="p-3">
      <h3>Users</h3>
      <ListGroup>
        {users.map(user => (
          <ListGroup.Item key={user.id}>{user.name}</ListGroup.Item>
        ))}
      </ListGroup>
    </div>
    </div>
  )
}

export default About








