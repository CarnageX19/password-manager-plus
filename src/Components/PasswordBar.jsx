import { useState,useEffect,useRef } from "react";
import "../Styles/PasswordBar.css";
import { useNavigate } from "react-router-dom";
import { useSelector,useDispatch } from "react-redux";
import {logout,setUser} from "../redux-slices/userLoginSlice"//for flushing username state variable
import logoutUser from "../services/logout";//for api call and cookie clear
import checkLoginStatus from "../services/checkLoginStatus";
import checkMasterPassword from "../services/checkMasterPassword";
import AddCredentials from "./AddCredentials";
import SetMasterPassword from "./SetMasterPassword";
import CredentialPanel from "./CredentialPanel";
import MasterKeyTimer from "./MasterKeyTimer";
import ThemeToggler from "./ThemeToggler";
import Header from "./Header";
import { FaCopy, FaRedo} from "react-icons/fa";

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
    //refresh toggle is changed whenever new credential is added, 
    //and when changed prompts credential panel refresh 
    //(fetches all credentials again)
    const [refreshToggle, setRefreshToggle] = useState(false);
    const passwordRef = useRef(null);
    const navigate = useNavigate();
    const username = useSelector((state) => state.userLoggedIn.userLoggedIn);
    const masterKey = useSelector((state) => state.userLoggedIn.masterKey);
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

    const setMasterPasswordTrue = () => {
          setIsMasterPasswordSet(true)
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
          try{  
              const [status, errorMsg] = await checkMasterPassword();
              setIsMasterPasswordSet(status);
              setMasterPasswordError(errorMsg);
          }
          catch(error)
          {
            if(error.message == 'AUTH_EXPIRED' || error.message == 'AUTH_INVALID')
            {
                dispatch(logout());
                navigate('/login');
            }
          }
        };

        if (username) {
            checkMasterPasswordStatus();
        }
    }, [username]); 

    //set an event for browser extension
    useEffect(()=>{
      if(masterKey)
      {
        window.postMessage({type:"NODE_VAULT_MASTER_KEY",masterKey:masterKey},window.location.origin);
        console.log(`Sending masterkey to message event listener for browser extension`)
      }
    },[masterKey])

    return (
  <div id="page">
  {/* Header */}
      <Header />
    {/* Password Generator Section */}
    <div id="password-container">
      {username && isMasterPasswordSet && 
      <AddCredentials 
        password={password} 
        onAdded={() => setRefreshToggle(prev => !prev)} 
      />}
      {!isMasterPasswordSet && masterPasswordError && (
        <div className="master-password-status">
            {masterPasswordError}
        </div>
      )}
      {!isMasterPasswordSet && username && (
        <SetMasterPassword onMasterPasswordSet={setMasterPasswordTrue} />
      )}

      {/* Password Input & Actions */}
      <div id="password-bar">
        <input
          type="text"
          id="password"
          value={password}
          ref={passwordRef}
          onChange={(e) => userTypedPassword(e.target.value)}
        />
        <button
          onClick={() => setPassword(randomString({ length: range, symbols: useSymbols }))}
          className="icon-btn"
          title="Generate New"
        >
          <FaRedo />
        </button>
        <button onClick={copyToClipboard} className="icon-btn" title="Copy">
          <FaCopy />
        </button>
      </div>

      {/* Password Modifiers */}
      <div id="password-modifiers">
        <label>
          <input type="checkbox" onChange={addSymbols} /> Add Symbols
        </label>
        <div id="password-length">
          <span>Password Length:</span>
          <input
            type="range"
            min="2"
            max="50"
            value={range}
            onChange={(e) => handleRangeChange(e.target.value)}
          />
          <span className="range-value">{range}</span>
        </div>
      </div>
    </div>

    {/* Floating Credential Panel */}
    {username && isMasterPasswordSet && (
        <CredentialPanel  refreshToggle={refreshToggle}/>
    )}
  </div>
    );
}

export default PasswordBar;