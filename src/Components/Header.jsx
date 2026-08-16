import { useDispatch, useSelector } from "react-redux"
import ThemeToggler from "./ThemeToggler"
import { useNavigate } from "react-router-dom"
import { FaSignOutAlt, FaSignInAlt, FaUser  } from "react-icons/fa";
import MasterKeyTimer from "./MasterKeyTimer";
import logoutUser from "../services/logout";
import { logout } from "../redux-slices/userLoginSlice";
import "../Styles/PasswordBar.css"

function Header({showAuthActions = true})
{
    const username = useSelector((state)=>state.userLoggedIn.userLoggedIn)
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = async()=>{
        const logoutStatus = await logoutUser();
        if(logoutStatus)
            dispatch(logout());
    }

    return(
        <div id="heading-text">
        {/* Brand */}
        <div id="brand">

        <img
            src="/node-vault.png"
            alt="Node Vault"
            id="brand-icon"
        />

        <div id="brand-text">

            <div id="brand-title">
            Node Vault
            </div>

            <div id="brand-subtitle">
            Secure. Simple. Yours.
            </div>

        </div>

        </div>
        {/* Login Area */}
        <div id="login-button">

            <ThemeToggler/>{/* Theme Toggle Button */}

            {username ? (
            <>
                <span style={{ marginRight: "8px", display: "flex", alignItems: "center" }}>
                    <FaUser style={{ marginRight: "5px" }} /> {username}
                </span>

                <MasterKeyTimer/> {/* Vault Unlock/Master Key Timer */}

                <button onClick={handleLogout} className="icon-btn" title="Logout">
                    <FaSignOutAlt /> Logout
                </button>
            </>
            ) : (
                (showAuthActions && (<button onClick={() => navigate("/login")} className="icon-btn" title="Login">
                                        <FaSignInAlt /> Login
                                    </button>))
            )}
        </div>
        </div>
    )
}

export default Header;