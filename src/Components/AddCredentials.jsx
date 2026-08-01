import { useRef, useState } from "react";
import addCredentials from "../services/addCredentials";
import MasterPasswordModal from "./MasterPasswordModal";
import '../Styles/AddCredentials.css';
import {logout} from "../redux-slices/userLoginSlice.js"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function AddCredentials({ password, onAdded }) {
    const [url,setUrl] = useState("https://");
    const web_username = useRef();
    const [modalOpen, setModalOpen] = useState(false);
    const [message,setMessage] = useState("Credentials added successfully!");
    const [errorMsg,setErrorMsg] = useState("");
    const [disableClick,setDisableClick] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const verifyUrl = (url)=>{
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            return false;
        }
        return true;
    }

    const handleAddClick = () => {
        setErrorMsg("");
        if(url.length == 0 && web_username.current.value.length == 0)
        {
            setErrorMsg('Website url and Username both cannot be empty at the same time.')
            return 1;
        }
        setModalOpen(true); 
    };

    const handleUrlChange = (e)=>{
        const value = e.target.value;

        if(!verifyUrl(value))
        {
            setErrorMsg("URL must begin with http:// or https://");
            setDisableClick(true)
            return;
        }
        setDisableClick(false)
        setErrorMsg("");
        setUrl(value);
    }

    const handleConfirm = async (masterPass) => {

        if(!verifyUrl(value))//redundant line for safety in case someone tampers with the UI
        {
            setErrorMsg("URL must begin with http:// or https://");
            return;
        }
        
        try {
            const resp = await addCredentials(
                url,
                web_username.current.value,
                password,
                masterPass
            );

            if (resp === 1) {
            // success
                onAdded(); // notify parent (PasswordBar → CredentialPanel) to refresh
            }
            return resp;
            
        } catch (error) {
            if(error.message == 'AUTH_EXPIRED' || error.message == 'AUTH_INVALID')
            {
                dispatch(logout());
                navigate('/login');
            }
        }
    };

    return (
        <>
            <div className="add-credentials-bar">
                <input 
                    type="text" 
                    placeholder="Enter website URL" 
                    className="cred-input"
                    value={url}
                    onChange={handleUrlChange}
                />
                <input 
                    type="text" 
                    placeholder="Enter username" 
                    className="cred-input"
                    ref={web_username}
                />
                <button onClick={handleAddClick} disabled={disableClick} className="cred-btn">
                    Add Credentials
                </button>
                <MasterPasswordModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    onConfirm={handleConfirm}
                    title="Confirm Add Credentials"
                    actionLabel="Add"
                    successMessage={message}
                    actionType="add"
                />
            </div>
            <p style={{color:"red"}}>{errorMsg}</p>
        </>
    );
}

export default AddCredentials;