import checkTokenValidity from "./checkTokenValidity";
import { setMasterKey } from "../redux-slices/userLoginSlice";
import { resetVaultTimer } from "../session-managers/vaultManager.js";

const serverUrl = import.meta.env.VITE_BACKEND_URL;

const addCredentials = async(url, web_username ,password,master_pass,key,dispatch) => {

    const {token} = await checkTokenValidity();
    
    const resp = await fetch(`${serverUrl}/addCredentials`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer ' + token
        },
        body: JSON.stringify({url,web_username,password,master_pass,masterKey:key})
    })

    const data = await resp.json();

    const {responseCode,masterKey,message} = data;

    if(responseCode == 1)
    {
        if(masterKey!=null)
            dispatch(setMasterKey(masterKey));
        resetVaultTimer(dispatch);
    }

    return {responseCode,masterKey,message};
}   

export default addCredentials;