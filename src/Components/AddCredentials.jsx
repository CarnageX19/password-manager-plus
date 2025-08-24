import { useRef, useState } from "react";
import addCredentials from "../services/addCredentials";
import MasterPasswordModal from "./MasterPasswordModal";
import '../Styles/AddCredentials.css';

function AddCredentials({ password, onAdded }) {
    const url = useRef();
    const web_username = useRef();
    const [modalOpen, setModalOpen] = useState(false);
    const [message,setMessage] = useState("Credentials added successfully!");

    const handleAddClick = () => {
        setModalOpen(true); 
    };

    const handleConfirm = async (masterPass) => {
        if(url.current.value.length == 0 && web_username.current.value.length == 0)
        {
            setMessage('Website url and Username both cannot be empty at the same time.')
            return 1;
        }
        const resp = await addCredentials(
            url.current.value,
            web_username.current.value,
            password,
            masterPass
        );

        if (resp === 1) {
            // success
            onAdded(); // notify parent (PasswordBar → CredentialPanel) to refresh
        }
        return resp;
    };

    return (
        <div className="add-credentials-bar">
            <input 
                type="text" 
                placeholder="Enter website URL" 
                ref={url} 
                className="cred-input"
            />
            <input 
                type="text" 
                placeholder="Enter username" 
                ref={web_username} 
                className="cred-input"
            />
            <button onClick={handleAddClick} className="cred-btn">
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
    );
}

export default AddCredentials;