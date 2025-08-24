import { useState, useEffect } from "react";
import "../Styles/DeleteBox.css";

function DeleteBox({ isOpen, onClose, onConfirm, creds }) {
  const [masterPass, setMasterPass] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  // reset state whenever modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setMasterPass("");
      setErrorMsg("");
      setSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    if (!masterPass.trim()) return;

    const result = await onConfirm(creds.id, creds.url, masterPass);

    if (result === 1) {
      setSuccess(true);
    } else if (result === -1) {
      setErrorMsg("Incorrect master password");
    } else {
      setErrorMsg("Internal server error");
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        {!success ? (
          <>
            <h3>Confirm Delete</h3>
            <p>
              Are you sure you want to delete credentials for:
              <br /> <b>{creds.url}</b> ({creds.web_username})
            </p>

            <input
              type="password"
              placeholder="Enter master password"
              value={masterPass}
              onChange={(e) => setMasterPass(e.target.value)}
            />

            {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

            <div className="modal-actions">
              <button className="cancel-btn" onClick={onClose}>Cancel</button>
              <button className="delete-btn" onClick={handleConfirm}>Delete</button>
            </div>
          </>
        ) : (
          <>
            <h3>Credential Deleted</h3>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={onClose}>Okay</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default DeleteBox;