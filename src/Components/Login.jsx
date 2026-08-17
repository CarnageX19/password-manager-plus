import { useNavigate } from "react-router-dom";
import {useState} from 'react'
import { useDispatch } from "react-redux";
import { setUser } from "../redux-slices/userLoginSlice";
import login from "../services/login";
import Header from "./Header";
import "../Styles/Login.css"

function Login()
{
    const navigate = useNavigate();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [message,setMessage]=useState("");
    const dispatch = useDispatch();

    const handleLogin = async (username,password)=>{
        const [isTokenGenerated,responseMsg] = await login(username,password);
        setMessage("");
        if(isTokenGenerated)
        {
            dispatch(setUser(username));
            navigate('/');
        }
        else
            setMessage(responseMsg);
    }

    return (
    <div>
        <Header showAuthActions={false} />
        <div className="auth-page">
            <div className="auth-card">
            <h2>Welcome Back!</h2>
            <input type="text" placeholder="Email Address" onChange={e => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button className="icon-btn" onClick={() => handleLogin(username, password)}>Login</button>
            <button className="secondary-btn" onClick={() => navigate("/signup")}>
                New? Signup Here
            </button>
            {message && <p className="error-message">{message}</p>}
            <p style={{color:'blue', cursor:'pointer'}} onClick = {()=>navigate('/recover')}>Forgot Password?</p>
            <p style={{color:'blue', cursor:'pointer'}} onClick = {()=>navigate('/')}> Head Back to Password Generator</p>
            </div>
        </div>
    </div>
    );

}

export default Login;