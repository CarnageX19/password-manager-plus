const serverUrl = import.meta.env.VITE_BACKEND_URL;
import authCheck from "./authCheck";

async function setMasterPin(pin)
{
    const [,,,username] = await authCheck();
    const resp = await fetch(`${serverUrl}/setMasterPin`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({username:username,pin:pin})
    });

    const data = await resp.json();
    return data.responseCode;
}

export default setMasterPin;