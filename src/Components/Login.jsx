import { useNavigate } from "react-router-dom";
import {useState} from 'react'
import { useDispatch } from "react-redux";
import { setUser } from "../redux-slices/userLoginSlice";
import '../Styles/globalStyles.css';
import generateToken from "../services/generateToken"

function Login()
{
    const navigate = useNavigate();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [message,setMessage]=useState("");
    const dispatch = useDispatch();
    const serverUrl = import.meta.env.VITE_BACKEND_URL;

    const handleLogin = async (username,password)=>{
        const [isTokenGenerated,responseMsg] = await generateToken(username,password);

        if(isTokenGenerated)
        {
            dispatch(setUser(username));
            navigate('/protected');
        }
        else
            setMessage(responseMsg);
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