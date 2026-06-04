import checkTokenValidity from "./checkTokenValidity";

const serverUrl = import.meta.env.VITE_BACKEND_URL;

const addCredentials = async(url, web_username ,password,master_pass) => {

    const {token} = await checkTokenValidity();
    
    const resp = await fetch(`${serverUrl}/addCredentials`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer ' + token
        },
        body: JSON.stringify({url,web_username,password,master_pass})
    })

    const data = await resp.json();
    return data.responseCode;
}   

export default addCredentials;