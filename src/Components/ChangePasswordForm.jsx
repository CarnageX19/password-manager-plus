import { useNavigate } from "react-router-dom";
import {useState} from 'react'
import { useDispatch } from "react-redux";
import { setUser } from "../redux-slices/userLoginSlice";
import changePassword from "../services/changePassword.js"
import "../Styles/Login.css"

function ChangePasswordForm({username,notifyParentPasswordChanged})
{
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [passwordSame, setPasswordSame] = useState(false)
    
    const checkConfirmPassword = (confirmPassword)=>{
        if(confirmPassword!=password)
            setMessage('Password is not same')
        else
        {
            setPasswordSame(true);
            setMessage('Password OK')
        }
    }

    const handleChangePassword = async(username,password)=>{
        setPasswordSame(false);
        const result = await changePassword(username,password);

        if(result.response == 1) 
            notifyParentPasswordChanged(true);
        else
            setMessage('Internal Server Error, could not update password');
    }

    return (
    <div className="auth-page">
        <div className="auth-card">
        <h2>User Verified: Enter New Password</h2>
        <input type="password" placeholder="Create New Password" onChange={e => setPassword(e.target.value)} />
        <input type="password" placeholder="Enter the same password again to confirm" onChange={(e)=>checkConfirmPassword(e.target.value)} />
        <button className="icon-btn" onClick={() => handleChangePassword(username, password)}>Change Password</button>
        <button className="secondary-btn" onClick={() => navigate("/login")}>
            Go Back to Login
        </button>
        <p style = {passwordSame ? {color:'green'}:{}}>{message}</p>
        </div>
    </div>
    );

}

export default ChangePasswordForm;