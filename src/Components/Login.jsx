import { useNavigate } from "react-router-dom";
import {useState,useEffect} from 'react'
import { useDispatch } from "react-redux";
import { setUser } from "../redux-slices/userLoginSlice";
import login from "../services/login";
import checkTokenValidity from "../services/checkTokenValidity";
import Header from "./Header";
import "../Styles/Login.css"

function Login()
{
    const navigate = useNavigate();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [message,setMessage]=useState("");
    const dispatch = useDispatch();
    const [checkingAuth, setCheckingAuth] = useState(true);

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

    useEffect(() => {
        let isMounted = true;
        const restoreSession = async () => {
            try {
                const session = await checkTokenValidity();
                if (!isMounted) 
                    return;
                //Existing session is valid
                dispatch(setUser(session.username));
                //Replace login in browser history
                navigate("/", { replace: true });
            }
            catch (error) {
                if (!isMounted) 
                    return;
                // These are expected when the user is not authenticated
                if (error.message === "AUTH_EXPIRED" ||error.message === "AUTH_INVALID") 
                    return;
                // Actual network/server error
                setMessage("Unable to verify your session. Please try again.");
            }
            finally {
                if (isMounted) 
                    setCheckingAuth(false);
            }
        };

        restoreSession();

        return () => {
            isMounted = false;
        };

    }, [dispatch, navigate]);


    if (checkingAuth) 
    {
        return (
        <div>
            <Header showAuthActions={false} />
            <div className="auth-page">
                <p>Checking your session...</p>
            </div>
        </div>
        );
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