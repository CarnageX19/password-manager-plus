import { useState,useEffect,useRef } from "react";
import "../Styles/PasswordBar.css";
import { useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import {logout,setUser} from "../redux-slices/userLoginSlice"//for flushing username state variable
import logoutUser from "../services/logout";//for api call and cookie clear
import checkLoginStatus from "../services/checkLoginStatus";
import checkMasterPassword from "../services/checkMasterPassword";
import AddCredentials from "./AddCredentials";
import SetMasterPassword from "./SetMasterPassword"

function PasswordBar()
{   
    const randomString = ({length = 11, symbols = false} = {}) =>{
        let charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        const symbolsSet = "!@#$%^&*()-_+={}[]:;><?/"
        if(symbols)
            charset+= charset+symbolsSet;

        let result = "";
        for(let i=0; i<length; i++)
            result+= charset[Math.floor(Math.random() * charset.length)]
        return result;
    }

    const [password,setPassword] = useState(randomString());
    const [useSymbols,setUseSymbols] = useState(false);
    const [range,setRange] = useState(11);
    const [isMasterPasswordSet, setIsMasterPasswordSet] = useState(false);
    const [masterPasswordError,setMasterPasswordError] = useState(null);
    const passwordRef = useRef(null);
    const navigate = useNavigate();
    const username = useSelector((state) => state.userLoggedIn.userLoggedIn);
    const dispatch = useDispatch();

    const addSymbols = ()=>{
        setUseSymbols((prev) => !prev)
    }

    const handleRangeChange = (newRange)=>{
        setRange(newRange);
    }

    const userTypedPassword = (newPassword)=>{
        setPassword(newPassword)
    }

    const copyToClipboard = ()=>{
        passwordRef.current.select();
        passwordRef.current.setSelectionRange(0,99999);
        navigator.clipboard.writeText(passwordRef.current.value);
    }

    const handleLogout = async()=>{
        const logoutStatus = await logoutUser();
        if(logoutStatus)
            dispatch(logout());
    }

    useEffect(()=>{
        setPassword(randomString({length:range,symbols:useSymbols}))
    },[useSymbols,range]);

    useEffect(()=>{
        const refreshLoginStatus = async()=>{
            const userName = await checkLoginStatus();
            if(userName)
                dispatch(setUser(userName));
            else
                dispatch(logout())
        }

        refreshLoginStatus();
    },[])

    useEffect(() => {
        const checkMasterPasswordStatus = async () => {
            const [status, errorMsg] = await checkMasterPassword();
            setIsMasterPasswordSet(status);
            setMasterPasswordError(errorMsg);
        };

        if (username) {
            checkMasterPasswordStatus();
        }
    }, [username]); 


    return(
        <div id="page">
            <div id="heading-text">
                Password Generator
                <div id="login-button">
                    {username ? (
                        <>
                            <span style={{ marginRight: '8px' }}>{username}</span>
                            <button onClick={handleLogout}>Logout</button>
                        </>
                    ) : (
                        <button onClick={() => navigate("/login")}>Login</button>
                    )}
                </div>
            </div>

            <div id="password-container">
                {username && isMasterPasswordSet && <AddCredentials password = {password}/>}
                {!isMasterPasswordSet && (masterPasswordError)}
                {!isMasterPasswordSet && username && (
                <SetMasterPassword onMasterPasswordSet={() => {
                    setIsMasterPasswordSet(true);
                    }} />
                )}
                <div id="password-bar">
                    <input type="text" id="password" value={password} ref={passwordRef} onChange={(e)=>userTypedPassword(e.target.value)}/>
                    <button onClick={copyToClipboard} id="copy">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                    <button onClick={()=> setPassword(randomString({length:range,symbols:useSymbols}))}> Generate</button>
                </div>
                <div id="password-modifers">
                    <span>Add Symbols</span>
                    <input type="checkbox" onChange={()=>{addSymbols()}}/>
                    <div id="password-length">
                        <span>Adjust Password Length </span>
                        <input type="range" min="2" max="50" value={range} onChange={(e)=>{handleRangeChange(e.target.value)}}/>
                        <span id="displayRange"> {range} </span>
                    </div>
                </div>
            </div>
        </div>
        )
}

export default PasswordBar;