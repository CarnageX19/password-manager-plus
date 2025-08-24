import authCheck from "./authCheck";

const serverUrl = import.meta.env.VITE_BACKEND_URL;

const addCredentials = async(url, web_username ,password) => {
    const [,,,username] = await authCheck();
    const master_pass = `194700`;

    //fetch call to addCredentials express route add the credentials -- yet to be done

    const resp = await fetch(`${serverUrl}/addCredentials`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body: JSON.stringify({username,url,web_username,password,master_pass})
    })
}   

export default addCredentials;