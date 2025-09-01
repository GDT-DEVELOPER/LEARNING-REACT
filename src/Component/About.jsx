import UsersTable from "./Api"
import Blog from "./Blog"
import Greet from "./Greet"


const About = () => {
    return(
        <div>
            <Blog/>
            <Greet/>
            <UsersTable/>
        </div>
    )
}

export default About