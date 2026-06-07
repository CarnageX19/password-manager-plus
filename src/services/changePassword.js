const changePassword = async(username,password)=>{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;

    const resp = await fetch(`${serverUrl}/changePassword`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
        },
        body:JSON.stringify({username,password})
    })

    const result = await resp.json();
    console.log(`changePassword service: ${JSON.stringify(result)}`)
    return result;
}

export default changePassword;