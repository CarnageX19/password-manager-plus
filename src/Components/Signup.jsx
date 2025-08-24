import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../Styles/Login.css"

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
    <div className="auth-page">
        <div className="auth-card">
        <h2>Signup to use Password Manager.</h2>
        <input type="text" placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button className="icon-btn" onClick={handleSignup}>Signup</button>
        <button className="secondary-btn" onClick={() => navigate("/login")}>
            Already have an account? Login Here
        </button>
        <p>{message}</p>
        </div>
    </div>
    );

}

export default Signup;