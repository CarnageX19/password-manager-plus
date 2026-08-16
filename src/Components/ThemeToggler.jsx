import { useSelector,useDispatch } from "react-redux";
import { changeTheme,setTheme } from "../redux-slices/themeSlice";
import "../Styles/ThemeToggler.css";
import { FaMoon, FaSun } from "react-icons/fa";
import { useEffect } from "react";

function ThemeToggler()
{
    const currentTheme = useSelector((state) => state.currentTheme.theme);
    const dispatch = useDispatch();

    useEffect(() => {
        document.documentElement.setAttribute("data-theme",currentTheme);
        localStorage.setItem('pw-theme',currentTheme)
    }, [currentTheme]);

    const handleChange = ()=>{
        dispatch(changeTheme())
    }

    return(
        <div>
            <button 
                type="button" 
                id="theme-toggle" 
                onClick={handleChange}
            >
                {currentTheme === "light" ? <FaSun /> : <FaMoon />}
            </button>

        </div>
    )
}

export default ThemeToggler;