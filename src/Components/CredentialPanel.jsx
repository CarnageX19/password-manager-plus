import { useEffect, useState } from "react";
import fetchCredentials from "../services/fetchCredentials";
import getPassword from "../services/getPassword"; 
import updateCredentials from "../services/updateCredentials"; 
import deleteCredential from "../services/deleteCredentials";
import MasterPasswordModal from "./MasterPasswordModal"; 
import updatePassword from "../services/updatePassword"; 
import { FaEye, FaEyeSlash, FaCopy, FaEdit, FaSave, FaTrash } from "react-icons/fa";
import '../Styles/CredentialPanel.css';
import { useDispatch,useSelector } from "react-redux";
import { logout } from "../redux-slices/userLoginSlice.js"
import { useNavigate } from "react-router-dom";

function CredentialPanel({ refreshToggle }) {
  //whenever new Credential is added from AddCredential component
  //onAdded is called which changes value of refreshToggle
  //whenever refreshToggle is changed, useEffect prompts the
  //entire credential panel to refresh and repopulate with the updated credential list
  const [credsArray, setCredsArray] = useState([]);
  const [filteredCreds, setFilteredCreds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalAction, setModalAction] = useState(null);
  const masterKey = useSelector((state)=>state.userLoggedIn.masterKey)
  //setModalAction is an object which dictates modal what show in its title
  //and confirm text
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCreds = async () => {
      try {
        
        const res = await fetchCredentials();
        setCredsArray(res);
        setFilteredCreds(res); // initially show all

      } catch (error) {
        if(error.message == 'AUTH_EXPIRED' || error.message == 'AUTH_INVALID')
        {
            dispatch(logout());
            navigate('/login');
        }
      }
    };
    fetchCreds();
  }, [refreshToggle]);

  // Filter dynamically whenever searchTerm changes
  useEffect(() => {
    if (!searchTerm.trim()) {//if search term is empty show all creds
      setFilteredCreds(credsArray);
    } else {
      const term = searchTerm.toLowerCase();
      const filtered = credsArray.filter((c) =>
        c.url.toLowerCase().includes(term)
      );
      setFilteredCreds(filtered);
    }
  }, [searchTerm, credsArray]);

  /** -------- Modal Actions -------- */
  const openShowPassword = (creds) => {
    setModalAction({
      type: "show",
      creds,
      onConfirm: async (masterPass,key) => {
        try {
              const {responseCode,password,message} = await getPassword(creds.id, masterPass,key,dispatch);
              if (responseCode===1) {
                setCredsArray((prev) =>
                  prev.map((item) =>
                    item.id === creds.id
                      ? { ...item, password: password, showPassword: true, visible: false }
                      : item
                  )
                );
              }
              return {responseCode,message};
        } catch (error) {
            console.error("openShowPassword ERROR:", error);

            if(error.message == 'TOKEN_EXPIRED' || error.message == 'TOKEN_INVALID')
            {
              dispatch(logout());
              navigate('/login')
            }
            return {responseCode: 0,message: error.message || "Something went wrong"};
        }
      }
    });
  };

  const openUpdateUsername = (creds) => {
    setModalAction({
      type: "update-username",
      creds,
      onConfirm: async (masterPass,key) => {
        try {
            const {responseCode,message} = await updateCredentials(creds,masterPass,key,dispatch);
            if (responseCode === 1) {
              setCredsArray((prev) =>
                prev.map((item) =>
                  item.id === creds.id ? { ...item, isEditingUsername: false } : item
                  //revert isEditingUsername to false  
                )
              );
            }
            return {responseCode,message};
        } catch (error) {
          console.error("openUpdateUsername ERROR:", error);
          if(error.message == 'AUTH_EXPIRED' || error.message == 'AUTH_INVALID')
            {
                dispatch(logout());
                navigate('/login');
            }
          return {responseCode: 0,message: error.message || "Something went wrong"};
        }
      }
    });
  };

  const openUpdatePassword = (creds) => {
    setModalAction({
      type: "update-password",
      creds,
      onConfirm: async (masterPass,key) => {
          try {
                const {responseCode,message} = await updatePassword(
                creds.id,
                creds.url,
                creds.web_username,
                creds.password, 
                masterPass,
                key,
                dispatch
              );
              if (responseCode === 1) {
                setCredsArray((prev) =>
                  prev.map((item) =>
                    item.id === creds.id ? { ...item, isEditingPassword: false } : item
                  )
                );
              }
              return {responseCode,message}; 
          } catch (error) {
            if(error.message == 'AUTH_EXPIRED' || error.message == 'AUTH_INVALID')
            {
              console.error("openUpdateUsername ERROR:", error);  
              dispatch(logout());
              navigate('/login');
            }
            return {responseCode: 0,message: error.message || "Something went wrong"};
          }
      }
    });
  };

  const openDeleteCredential = (creds) => {
    setModalAction({
      type: "delete",
      creds,
      onConfirm: async (masterPass,key) => {
        try {

          const {responseCode,message} = await deleteCredential(creds.id, creds.url, masterPass,key, dispatch);
          if (responseCode === 1) {
            setCredsArray((prev) => prev.filter((c) => c.id !== creds.id));
          }

          return {responseCode,message};
        } catch (error) {
          console.error("openUpdateUsername ERROR:", error);   
          if(error == 'AUTH_INVALID' || error=='AUTH_EXPIRED')
          {
            navigate('/login');
            dispatch(logout());
          }
          return {responseCode: 0,message: error.message || "Something went wrong"};
        }
      }
    });
  };

  const toggleEdit = (id, field) => {
    //toggle edit adds a new field like isEditingPassword or isEditingUsername
    //with the matching id
    //since these fields are not set initially they are undefined
    //and since !undefined = true
    //it sets them as true like [field] : !item[field]
    //e.g. isEditingUsername : !item.isEditingUsername
    //which is : isEditingUsername : !undefined (or true)
    setCredsArray((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: !item[field] } : item
      )
    );
  };

  const handleInputChange = (id, field, value) => {
    setCredsArray((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  /** -------- Render -------- */
  return (
    <div id="floating-credentials">
      {/* 🔍 Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by website URL..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <ul>
        {filteredCreds == null || filteredCreds.length === 0 ? (
          <li className="nullCreds">
            {searchTerm ? "No matching websites found" : "No Credentials Added yet"}
          </li>
        ) : (
          filteredCreds.map((creds) => (
            <li key={creds.id} className="credential-item">
              <div className="credential-site">
                <a href={`${creds.url.startsWith('http')?'':'https://'}${creds.url}`} target="_blank" rel="noreferrer">
                  {creds.url}
                </a>
              </div>

              {/* Username */}
              <div className="credential-label">Username</div>
              <div className="credential-username-row">
                {creds.isEditingUsername ? (
                  <input
                    type="text"
                    value={
                      creds.web_username.length === 0
                        ? `Username Not Specified`
                        : creds.web_username
                    }
                    onChange={(e) =>
                      handleInputChange(creds.id, "web_username", e.target.value)
                    }
                  />
                ) : (
                  <input type="text" value={creds.web_username} readOnly />
                )}

                <div className="username-actions">
                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(creds.web_username)
                    }
                    title="Copy"
                  >
                    <FaCopy />
                  </button>

                  {creds.isEditingUsername ? (
                    <button onClick={() => openUpdateUsername(creds)} title="Save">
                      <FaSave />
                    </button>
                  ) : (
                    <button
                      onClick={() => toggleEdit(creds.id, "isEditingUsername")}
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="credential-label">Password</div>
              <div className="credential-password-row">
                {creds.showPassword ? (
                  <>
                    {creds.isEditingPassword ? (
                      <input
                        type={creds.visible ? "text" : "password"}
                        value={creds.password}
                        onChange={(e) =>
                          handleInputChange(creds.id, "password", e.target.value)
                        }
                      />
                    ) : (
                      <input
                        type={creds.visible ? "text" : "password"}
                        value={creds.password}
                        readOnly
                      />
                    )}

                    <div className="password-actions">
                      <button
                        onClick={() =>
                          setCredsArray((prev) =>
                            prev.map((i) =>
                              i.id === creds.id
                                ? { ...i, visible: !i.visible }
                                : i
                            )
                          )
                        }
                        title={creds.visible ? "Hide" : "Show"}
                      >
                        {creds.visible ? <FaEyeSlash /> : <FaEye />}
                      </button>

                      <button
                        onClick={() =>
                          navigator.clipboard.writeText(creds.password)
                        }
                        title="Copy"
                      >
                        <FaCopy />
                      </button>

                      {creds.isEditingPassword ? (
                        <button
                          onClick={() => openUpdatePassword(creds)}
                          title="Save"
                        >
                          <FaSave />
                        </button>
                      ) : (
                        <button
                          onClick={() =>
                            toggleEdit(creds.id, "isEditingPassword")
                          }
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                      )}

                      <button
                        onClick={() =>
                          setCredsArray((prev) =>
                            prev.map((i) =>
                              i.id === creds.id
                                ? {
                                    ...i,
                                    showPassword: false,
                                    password: "",
                                  }
                                : i
                            )
                          )
                        }
                        title="Close"
                      >
                        ❌
                      </button>
                    </div>
                  </>
                ) : (
                  <button onClick={() => openShowPassword(creds)}>
                    Show Password
                  </button>
                )}
              </div>

              <div className="delete-row">
                <button
                  className="delete-btn"
                  onClick={() => openDeleteCredential(creds)}
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>

      <MasterPasswordModal
        isOpen={!!modalAction}
        //double exclamation will convert modalAction == null to false, or true if not null
        //so if modalAction == null make isOpen false or dont open modal
        onClose={() => setModalAction(null)}
        onConfirm={modalAction?.onConfirm}
        title={
          modalAction?.type === "delete"
            ? "Confirm Delete"
            : modalAction?.type === "update-username"
            ? "Confirm Username Update"
            : modalAction?.type === "update-password"
            ? "Confirm Password Update"
            : "Show Password?"
        }
        actionLabel={
          modalAction?.type === "delete"
            ? "Delete"
            : modalAction?.type === "update-username"
            ? "Save Username"
            : modalAction?.type === "update-password"
            ? "Save Password"
            : "Show"
        }
        successMessage={
          modalAction?.type === "delete"
            ? "Credential Deleted"
            : modalAction?.type === "update-username"
            ? "Username Updated"
            : modalAction?.type === "update-password"
            ? "Password Updated"
            : "Password Revealed"
        }
        actionType={modalAction?.type}
      />
    </div>
  );
}

export default CredentialPanel;