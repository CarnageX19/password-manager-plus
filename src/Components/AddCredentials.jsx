import { useRef, useState } from "react";
import addCredentials from "../services/addCredentials";
import MasterPasswordModal from "./MasterPasswordModal";
import '../Styles/AddCredentials.css';
import {logout} from "../redux-slices/userLoginSlice.js"
import { useDispatch, useSelector} from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaUser,FaPlus,FaGlobe } from "react-icons/fa";

function AddCredentials({ password, onAdded }) {
    const username = useSelector((state) => state.userLoggedIn.userLoggedIn)
    const [url,setUrl] = useState("https://");
    const [webUsername,setWebUsername] = useState(username);
    const [modalOpen, setModalOpen] = useState(false);
    const [message,setMessage] = useState("Credentials added successfully!");
    const [errorMsg,setErrorMsg] = useState("");
    const [disableClick,setDisableClick] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const verifyUrl = (url) => {
        //url should start with https or http
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            return false;
        }

        const remaining = url.replace(/^https?:\/\//, "").trim();
        //url shouldn't be empty after stripping http or https
        return remaining.length > 0;
    };
    const handleAddClick = async() => {
        setErrorMsg("");
        if(!verifyUrl(url))
        {
            setErrorMsg('Website url and Username both cannot be empty at the same time and must start with either http:// or https://')
            return;
        }
        setModalOpen(true);
    };

    const handleUrlChange = (e) => {
        const value = e.target.value;//url
        setUrl(value);

        if (value === "http://" || value === "https://") {
            setErrorMsg("");
            setDisableClick(true);
            return;
        }

        if (!verifyUrl(value)) {
            setErrorMsg("URL must begin with http:// or https://");
            setDisableClick(true);
            return;
        }

        setErrorMsg("");
        setDisableClick(false);
    };

    const handleWebUsernameChange = (e)=>{
        setWebUsername(e.target.value);
    }

    //addConfirm makes the API call and is passed to onConfirm in MasterPasswordModal
    const addConfirm = async (masterPass,masterKey) => {

        if(!verifyUrl(url))//redundant line for safety in case someone tampers with the UI
        {
            setErrorMsg("URL must begin with http:// or https:// and should not be empty");
            return;
        }
        try {
            const resp = await addCredentials(
                url,
                webUsername,//web username
                password,
                masterPass,
                masterKey,
                dispatch//addCredentials.js helper will set the masterKey
            );

            if (resp.responseCode === 1) {
            // success
                onAdded(); // notify parent (PasswordBar → CredentialPanel) to refresh
            }
            return {responseCode:resp.responseCode,message:resp.message};
            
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
                <div className="input-with-icon">
                    <FaGlobe className="input-icon" />
                    <input
                        className="cred-input"
                        type="text"
                        value={url}
                        placeholder="Web Url"
                        onChange={handleUrlChange}
                    />
                </div>
                <div className="input-with-icon">
                    <FaUser className="input-icon user-icon" />

                    <input
                        className="cred-input"
                        type="text"
                        value={webUsername}
                        placeholder="Enter username"
                        onChange={handleWebUsernameChange}
                    />
                </div>
                <button onClick={handleAddClick} disabled={disableClick} className="cred-btn">
                    Add Credentials
                    <FaPlus />
                </button>
                <MasterPasswordModal
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    onConfirm={addConfirm}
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