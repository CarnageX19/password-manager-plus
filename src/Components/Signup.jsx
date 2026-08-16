import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "./Header";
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
        return data
    } catch (error) {
        throw new Error('Signing Error')
    }
}

function Signup()
{
    const [message,setMessage] = useState("");
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [recovery,setRecovery] = useState("");
    const [copied, setCopied] = useState(false);
    const navigate = useNavigate();
    const handleSignup= async ()=>{
        setRecovery('');
        try{
            const result = await signupUser(username,password);
            if(result.responseCode=='1')
                setRecovery(result.recoveryKey);
            setMessage(result.message)
        }
        catch(error)
        {
            setMessage('Internal Server Error')
        }
    }

    const copyRecovery = async () => {
        try {
            await navigator.clipboard.writeText(recovery);
            setCopied(true);
            setTimeout(() => {
                setCopied(false);
            }, 2000);//this changes the copied tick button to copy again in 2s
        }
        catch {
            setMessage("Failed to copy key");
        }
    };
    
    return (
    <>
    <Header showAuthActions={false}/>
        <div className="auth-page">
            <div className="auth-card">
            <h2>Signup to use Password Manager.</h2>
            <input type="text" placeholder="Username" onChange={e => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button className="icon-btn" onClick={handleSignup}>Signup</button>
            <button className="secondary-btn" onClick={() => navigate("/login")}>
                {recovery==''?"Already have an account? Login Here"
                :"Go Back to login"}
            </button>
            <p>{message}</p>

            {recovery!='' &&(<div className="recovery-box">

                <h3>Recovery Key</h3>

                <p className="recovery-warning">
                    Save this key somewhere safe. You will not be able to recover your account without it.
                </p>

                <div className="recovery-key">
                    {recovery}
                </div>

                <button className="copy-btn" onClick={copyRecovery}>
                    {copied ? "Copied ✓" : "Copy Key"}
                </button>

                    </div>)}

            </div>
        </div>
    </>
    );

}

export default Signup;