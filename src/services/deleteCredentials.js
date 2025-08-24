import authCheck from "./authCheck"

async function deleteCredential(id, url,master_pass)
{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    const [,,,username] = await authCheck();
    const resp = await fetch(`${serverUrl}/deleteCredentials`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({username:username,id:id,url:url,master_pass:master_pass})
    })

    const data = await resp.json();
    return data.responseCode;
}

export default deleteCredential;