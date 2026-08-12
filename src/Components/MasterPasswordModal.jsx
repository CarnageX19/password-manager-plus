import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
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
  const [showSuccessWindow, setShowSuccessWindow] = useState(false);

  //fetch masterKey from state
  const masterKey = useSelector((state)=>state.userLoggedIn.masterKey);
  const [hideInputBar,setHideInputBar] = useState(false);
  //if masterKey is set, and operation is successfull, then modal is called with showInputBar=false, 
  //if showInputBar is false, then modal wont show the input bar for master pin
  //will directly show the success message

  useEffect(() => {
    if (isOpen) {
      setMasterPass("");
      setErrorMsg("");

      if(masterKey)
      {
        setHideInputBar(true);
        setShowSuccessWindow(true);
      }
      else
      {
        setHideInputBar(false);
        setShowSuccessWindow(false);
      }
    }
  }, [isOpen]);

  if(!isOpen)//if isOpen is set to false dont render the modal, return
    return;

  const handleConfirm = async () => {
    if (!masterPass.trim()) return;//if confirm clicked without entering anything

    try {
      const {responseCode,message} = await onConfirm(masterPass,masterKey);

      if (responseCode === 1)
      {
        setShowSuccessWindow(true);
      }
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

        {!hideInputBar && (
          <>
            <h3>{title}</h3>
            <input
                type="password"
                placeholder="Enter master password"
                value={masterPass}
                onChange={(e) => setMasterPass(e.target.value)}
            />
            <div className="modal-actions">
              <button className="cancel-btn" onClick={onClose}>Cancel</button>
              <button className="delete-btn" onClick={handleConfirm}>{actionLabel}</button>
            </div>
          </>
        )}
            {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}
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
