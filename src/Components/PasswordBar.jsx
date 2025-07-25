import { useState,useEffect,useRef } from "react";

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
    const [useSymbols,setUseSymbols] = useState(false)
    const [range,setRange] = useState(11)
    const passwordRef = useRef(null)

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

    useEffect(()=>{
        setPassword(randomString({length:range,symbols:useSymbols}))
    },[useSymbols,range])

    return(<div id="password-bar">
        <span id="heading-text"> Password Manager</span>
        <input type="text" value={password} ref={passwordRef} onChange={(e)=>userTypedPassword(e.target.value)}/>
        <button onClick={copyToClipboard}>
            <i class="fa-regular fa-copy"></i>
        </button>
        <button onClick={()=> setPassword(randomString({length:range,symbols:useSymbols}))}> Generate New</button>
        <div id="password-modifers">
            <input type="checkbox" onChange={()=>{addSymbols()}}/>
            <span>Add Symbols</span>
            <input type="range" min="2" max="50" value={range} onChange={(e)=>{handleRangeChange(e.target.value)}}/>
            <span id="displayRange"> {range} </span>
        </div>
        </div>)
}

export default PasswordBar;