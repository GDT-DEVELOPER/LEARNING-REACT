import { useState } from "react";


const Greet = () => {
    const [name, setName] = useState("")
    
    const handleSubmit = (e) => {
         e.preventDefault(); // stop page reload
         alert(`hello ${name}`)
    };

    return (
        <form onSubmit={handleSubmit}>
            <input value={name} 
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            className="form-control mb-2"/>
            <button className="btn btn-primary">Submit</button>
        </form>
    )
}


export default Greet