import { useNavigate } from "react-router-dom";
import { useState } from "react";
import '../Styles/globalStyles.css';

async function signupUser(username,password)
{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    try {
        const response = await fetch(`${serverUrl}/signup`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body: JSON.stringify({username,password})
        })

        const data = await response.json();
        console.log(`Response from Server: ${data.message}`)
    } catch (error) {
        console.log(`Failed to get server response`);
    }
}

function Signup()
{
    const [message,setMessage] = useState("");
    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")
    const navigate = useNavigate();
    const handleSignup= async ()=>{
        
        try{
            await signupUser(username,password);
            navigate('/');
        }
        catch(error)
        {
            setMessage("Failed to signup")
        }
    }
    
    return (
        <div className="flex">
            <p>{message}</p>
            <input type="text" placeholder="username" onChange= {e => setUsername(e.target.value)}/>
            <input type="password" placeholder="password" onChange= {e => setPassword(e.target.value)}/>
            <input type="button" value="Singup" onClick={handleSignup}/>
            <input type="button" value="Already have an account? Login Here" onClick={()=>navigate('/')}/>
        </div>
    )
}

export default Signup;