import authCheck from "./authCheck";

async function fetchCredentials()
{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    
    const [,,,username] = await authCheck();
    const resp = await fetch(`${serverUrl}/fetchCredentials`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({username:username})
    })

    const data = await resp.json();
    if(data)
        return data.creds;
    return null;
}

export default fetchCredentials;