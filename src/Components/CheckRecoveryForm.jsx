import { useNavigate } from "react-router-dom";
import {useState} from 'react'
import { useDispatch } from "react-redux";
import { setUser } from "../redux-slices/userLoginSlice";
import recovery from "../services/recovery.js";
import "../Styles/Login.css"

function CheckRecoveryForm({notifyParentUsername})
{
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [username, setUsername] = useState('');
    const [recoveryKey, setRecoveryKey] = useState('');
    const [message, setMessage] = useState('');

    const handleRecovery = async(username, recoveryKey)=>{
        if(username === '' || recoveryKey === '')
        {
            setMessage('One of the parameters are empty');
        }
        else
        {
            const result = await recovery(username, recoveryKey);
            if(result.response == 2)
                setMessage('Incorrent Recovery Code')
            else if(result.response == 0)
                setMessage('User doesnt exist');
            else if(result.response==3)
                setMessage('Internal Server Error')
            else
                notifyParentUsername(username);
        }
    }

    return (
    <div className="auth-page">
        <div className="auth-card">
        <h2>Enter username and Recovery key given during sign up to proceed</h2>
        <input type="text" placeholder="Username" onChange={e => setUsername(e.target.value)} />
        <input type="text" placeholder="Recovery Key" onChange={e => setRecoveryKey(e.target.value)} />
        <button className="icon-btn" onClick={() => handleRecovery(username, recoveryKey)}>Verify Recovery PIN</button>
        <button className="secondary-btn" onClick={() => navigate("/login")}>
            Go Back to Login
        </button>
        <p>{message}</p>
        </div>
    </div>
    );

}

export default CheckRecoveryForm;