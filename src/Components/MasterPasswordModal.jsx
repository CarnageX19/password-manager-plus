import { useState, useEffect } from "react";
import "../Styles/DeleteBox.css"; // reuse same styling

function MasterPasswordModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Enter Master Password", 
  actionLabel = "Confirm", 
  successMessage = "Action completed successfully!", 
  hideInputBar,//if masterKey is set, and operation is successfull, then modal is called with showInputBar=false, 
  //if showInputBar is false, then modal wont show the input bar for master pin
  //will directly show the success message
  actionType 
}) {
  const [masterPass, setMasterPass] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [showSuccessWindow, setShowSuccessWindow] = useState(false);
  //if hideInput bar is true, then show Success Message (showSuccessMessage is true)
  useEffect(() => {
    if (isOpen) {
      setMasterPass("");
      setErrorMsg("");
      setShowSuccessWindow(hideInputBar)//update showSuccessWindow when the component is opened within the same instance
    }
  }, [isOpen]);

  //closes/dont render modal if isOpen is set to false
  if (!isOpen) return null;

  console.log("Modal props:", {
    isOpen,
    hideInputBar
  });

  console.log("Modal state:", {
      showSuccessWindow
  });

  const handleConfirm = async () => {
    if (!masterPass.trim()) return;//if confirm clicked without entering anything

    try {
      //confirm function is the one which calls the api to the backend
      //conFirm's second argument is always the masterKey,
      //if modal is called then most likely masterKey was not found
      //so masterKey is empty
      const {responseCode,message} = await onConfirm(masterPass,null);

      if (responseCode === 1)
        setShowSuccessWindow(true);
      else 
        setErrorMsg(message);
    } catch (err) 
    {
      setErrorMsg("Something went wrong");
      console.error(`MasterPasswordModal Component Error ${err}`)
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        {!showSuccessWindow ? (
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
