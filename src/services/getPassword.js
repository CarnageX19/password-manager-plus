import checkTokenValidity from "./checkTokenValidity.js";
async function getPassword(id,master_pass)
{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    const {token} = await checkTokenValidity();
    const resp = await fetch(`${serverUrl}/getPassword`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer '+token,
        },
        body:JSON.stringify({id:id,master_pass:master_pass})
    })

    const data = await resp.json();
    return data.password;
}

export default getPassword;