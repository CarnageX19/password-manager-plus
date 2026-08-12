import checkTokenValidity from "../services/checkTokenValidity.js"
const serverUrl = import.meta.env.VITE_BACKEND_URL;

async function deleteCredential(id, url,master_pass,key)
{
    const masterKey = key == null ? '' : key;

    const {token} = await checkTokenValidity();
    const resp = await fetch(`${serverUrl}/deleteCredentials`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer '+ token,
        },
        body:JSON.stringify({id:id,url:url,master_pass:master_pass,masterKey})
    })

    const data = await resp.json();
    return {responseCode:data.responseCode,masterKey:data.masterKey};
}

export default deleteCredential;