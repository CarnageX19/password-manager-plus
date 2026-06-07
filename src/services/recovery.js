const recovery = async(username, recoveryKey)=>{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    const resp = await fetch(`${serverUrl}/recovery`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({username,recoveryKey})
    })

    const result = await resp.json();

    return result;    
}

export default recovery