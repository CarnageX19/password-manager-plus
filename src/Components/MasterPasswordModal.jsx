import { useState, useEffect } from "react";
import "../Styles/DeleteBox.css"; // reuse same styling

function MasterPasswordModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Enter Master Password", 
  actionLabel = "Confirm", 
  successMessage = "Action completed successfully!", 
  actionType 
}) {
  const [masterPass, setMasterPass] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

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

    try {
      const result = await onConfirm(masterPass);
      if (result === 1 || result?.password) {
        setSuccess(true);
      } else if (result === -1) {
        setErrorMsg("Incorrect master password");
      } else if (result === 2) {
        setErrorMsg(
          actionType === "update-password"
            ? "Invalid new password"
            : actionType === "update-username"
            ? "Invalid username"
            : "Server rejected request"
        );
      }
      else if(result == 3)
      {
        setErrorMsg('Record Already exists');
      }
      else 
      {
        setErrorMsg("Internal server error");
      }
    } catch (err) {
      setErrorMsg("Something went wrong");
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        {!success ? (
          <>
            <h3>{title}</h3>
            <input
              type="password"
              placeholder="Enter master password"
              value={masterPass}
              onChange={(e) => setMasterPass(e.target.value)}
            />
            {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
            <div className="modal-actions">
              <button className="cancel-btn" onClick={onClose}>Cancel</button>
              <button className="delete-btn" onClick={handleConfirm}>{actionLabel}</button>
            </div>
          </>
        ) : (
          <>
            <h3>{successMessage}</h3>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={onClose}>Okay</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MasterPasswordModal;
