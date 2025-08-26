
import { useState ,useEffect } from "react";


const Api = () =>{

    const [users , setUsers] = useState([])

    useEffect(() =>{
        const fetchData = async() =>{
              try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const result = await response.json();
        console.log(result);
        setUsers(result);
        }catch(error){
            console.log(error.message)
        }
        };
        fetchData();
    }, []);
    return(
        <>
        <ul>
            {users.map((u) => (
                <li key={u.id}>{u.name}</li>
            ))}
        </ul>
        </>
    )
}

export default Api