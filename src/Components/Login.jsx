import { useNavigate } from "react-router-dom";
import {useState} from 'react'
import '../Styles/globalStyles.css';

function Login()
{
    const navigate = useNavigate();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [message,setMessage]=useState("")
    const serverUrl = import.meta.env.VITE_BACKEND_URL;

    const handleLogin = async (username,password)=>{
        const resp = await fetch(`${serverUrl}/login`,{
            method:'POST',
            credentials:'include',//include credentials (cookies) in the api call
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify({username,password}),
        });

        const data = await resp.json();
        const {response,token} = data;//this token is the temporary access token

        if(response == 0)
            setMessage('User doesnt exists');
        else if(response==-1)
            setMessage('Incorrect Password');
        else if(response == 2)
            setMessage('Server Error')
        else
        {
            localStorage.setItem('pmjwt',token);//access token in localStorage
            navigate('/protected')
        }
    }

    return (
        <div className="flex">
            <input type="text" placeholder="username" onChange= {e => setUsername(e.target.value)}/>
            <input type="password" placeholder="password" onChange= {e => setPassword(e.target.value)}/>
            <input type="button" value="Login" onClick={()=>handleLogin(username,password)}/>
            <input type="button" value="New? Singup Here" onClick={()=>navigate("/signup")}/>
            <p style={{color:'red'}}>{message}</p>
        </div>
    )
}

export default Login;