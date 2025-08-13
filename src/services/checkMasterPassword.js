const serverUrl = import.meta.env.VITE_BACKEND_URL;
import authCheck from "../services/authCheck";

const checkMasterPassword = async()=>{
    const [,,,username] = await authCheck();
    
    const resp = await fetch(`${serverUrl}/checkMasterPassword`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({username:username}),
    })

    const data = await resp.json();
    const responseCode = data.responseCode;

    console.log(data)

    if(responseCode == 1)
        return [true,null];
    else if(responseCode == 0)
        return [false,'No Master Password Set'];
    else
        return [false,'Internal Server Error'];
}

export default checkMasterPassword;