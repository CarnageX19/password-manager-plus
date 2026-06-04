import checkTokenValidity from "./checkTokenValidity.js";

async function fetchCredentials()
{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    
    const {token} = await checkTokenValidity();
    const resp = await fetch(`${serverUrl}/fetchCredentials`,{
    method:'POST',
    headers:{
        'Content-Type':'application/json',
        'Authorization':'Bearer '+ token,
        },
    })

    const data = await resp.json();
    if(data)
        return data.creds;
    return null;
}

export default fetchCredentials;