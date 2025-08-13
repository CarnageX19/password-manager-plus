import { useRef } from "react";
import addCredentials from "../services/addCredentials";
import authCheck from "../services/authCheck";
import { useSelector } from "react-redux";

function AddCredentials({password})
{
    const url = useRef();
    const web_username = useRef();

    const handleAdd = async()=>{
        await addCredentials(url.current.value,web_username.current.value,password);
    }

    return (
        <div>
            <input type="text" placeholder="Enter website URL" ref={url}/>
            <input type="text" placeholder="Enter username" ref={web_username}/>
            <input type="button" value="Add Credentials" onClick={handleAdd}/>
        </div>
    )
}

export default AddCredentials;