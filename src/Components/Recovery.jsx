import { useState } from "react"
import CheckRecoveryForm from "./CheckRecoveryForm"
import ChangePasswordForm from "./ChangePasswordForm"
import "../Styles/Login.css"
import { useNavigate } from "react-router-dom";
import Header from "./Header"

function Recovery() {
    const [username, setUsername] = useState('');
    const [passwordChanged, setPasswordChanged] = useState(false);
    const navigate = useNavigate();

    return (
    <>
        <Header showAuthActions={false}/>
        {!passwordChanged && 
            (username==='' ?
            <CheckRecoveryForm notifyParentUsername={setUsername}/>
            :<ChangePasswordForm username={username} notifyParentPasswordChanged={setPasswordChanged}/>)}

        {passwordChanged && 
        (<div className="auth-page">
            <div className="auth-card">
                <p style={{color:'green'}}>Password Change Success</p>
                <button className="secondary-btn" onClick = {()=> navigate('/login')}>Go Back to login</button>
            </div>
        </div>)}
    </>
  )
}

export default Recovery