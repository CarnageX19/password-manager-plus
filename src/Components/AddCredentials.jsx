import { useRef } from "react";
import addCredentials from "../services/addCredentials";
import '../Styles/AddCredentials.css';

function AddCredentials({ password }) {
    const url = useRef();
    const web_username = useRef();

    const handleAdd = async () => {
        await addCredentials(url.current.value, web_username.current.value, password);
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
            <button onClick={handleAdd} className="cred-btn">
                Add Credentials
            </button>
        </div>
    );
}

export default AddCredentials;
