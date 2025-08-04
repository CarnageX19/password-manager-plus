import '../Styles/globalStyles.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Delete()
{   
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [message, setMessage] = useState("")
    const navigate = useNavigate();
    const serverUrl = import.meta.env.VITE_BACKEND_URL;

    const handleDelete = async()=>{
        const response = await fetch(`${serverUrl}/deletecreds`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify({username,password})
        })

        const data = await response.json();
        const responseCode = data.response;

        if(responseCode == 1)
        {
            alert('User Successfully deleted');
            navigate('/');
        }
        else if(responseCode == 0)
            setMessage('User not found');
        else if(responseCode == -1)
            setMessage('Incorrect Password');
        else
            setMessage('ServerError');

    }

    return (
        <div className="flex">
            <input type="text" onChange={(e) => setUsername(e.target.value)}/>
            <input type="password" onChange={(e) => setPassword(e.target.value)}/>
            <input type="button" value="Delete username" onClick={handleDelete}/>
            <p style={{color:"red"}}>{message}</p>
        </div>
    )
}

export default Delete;