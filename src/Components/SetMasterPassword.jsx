import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import setMasterPin from "../services/setMasterPin";
import "../Styles/SetMasterPassword.css"

function SetMasterPassword({ onMasterPasswordSet }) {
    const [pin, setPin] = useState("");
    const [confirmPin, setConfirmPin] = useState("");
    const [message,setMessage] = useState(null)
    const [showPin, setShowPin] = useState(false);

    const handlePinChange = (e, setter) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 6);//replace text with blank
        setter(value);
    };

    const handleSubmit = async() => {
        setMessage(null);
        if (pin.length !== 6) {
            setMessage("PIN must be exactly 6 digits");
        } else if (pin !== confirmPin) {
            setMessage("PINs do not match");
        } else {
            const resp = await setMasterPin(pin);
            if(resp == 1)
            {
                setMessage('Pin set successfully');
                onMasterPasswordSet();
            }
            else
                setMessage('Server ran into an error')
        }
    };

    return (
        <div className="set-master-bar">
            <div style={{ display: "flex", alignItems: "center" }}>
                <input
                    type={showPin ? "text" : "password"}
                    placeholder="Enter 6-digit PIN"
                    value={pin}
                    onChange={(e) => handlePinChange(e, setPin)}
                    maxLength={6}
                    inputMode="numeric"
                    className="pin-input"
                />
                <button
                    type="button"
                    onClick={() => setShowPin((prev) => !prev)}
                    className="toggle-visibility"
                >
                    {showPin ? <FaEyeSlash /> : <FaEye />}
                </button>
            </div>

            <input
                type={showPin ? "text" : "password"}
                placeholder="Confirm PIN"
                value={confirmPin}
                onChange={(e) => handlePinChange(e, setConfirmPin)}
                maxLength={6}
                inputMode="numeric"
                className="pin-input"
            />

            <button onClick={handleSubmit} className="set-btn">
                Set Master Password
            </button>

            {message && <p className="msg">{message}</p>}
        </div>
    );

}

export default SetMasterPassword;
