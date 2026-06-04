const serverUrl = import.meta.env.VITE_BACKEND_URL;
import checkTokenValidity from "./checkTokenValidity.js";

async function setMasterPin(pin)
{
    const {token} = await checkTokenValidity()
    const resp = await fetch(`${serverUrl}/setMasterPin`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer '+token,
        },
        body:JSON.stringify({pin:pin})
    });

    const data = await resp.json();
    return data.responseCode;
}

export default setMasterPin;