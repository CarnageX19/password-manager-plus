const serverUrl = import.meta.env.VITE_BACKEND_URL;
import checkTokenValidity from "./checkTokenValidity";

const checkMasterPassword = async()=>{
    const {token} = await checkTokenValidity();
    
    const resp = await fetch(`${serverUrl}/checkMasterPassword`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer '+token,
        },
    })

    const data = await resp.json();
    const responseCode = data.responseCode;

    if(responseCode == 1)
        return [true,null];
    else if(responseCode == 0)
        return [false,'No Master Password Set'];
    else
        return [false,'Internal Server Error'];
}

export default checkMasterPassword;