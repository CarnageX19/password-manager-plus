const useGenerateToken = async (username,password)=>{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    let responseMsg = '';
    let tokenGenerated = false;
    
    const resp = await fetch(`${serverUrl}/login`,{
    method:'POST',
    credentials:'include',//include credentials (cookies) in the api call
    headers:{
        'Content-Type':'application/json',
            },
            body:JSON.stringify({username,password}),
    });

    const data = await resp.json();
    const {response,token} = data;//this token is the temporary access token

    console.log(JSON.stringify(data))

    if(response == 0)
        responseMsg = 'User doesnt exists';
    else if(response==-1)
        responseMsg = 'Incorrect Password';
    else if(response == 2)
        responseMsg = 'Server Error';
    else
    {
        localStorage.setItem('pmjwt',token);//store access token in localStorage
        responseMsg = 'Login Successfull';
        tokenGenerated = true;

    }
        
    return [tokenGenerated,responseMsg];
}

export default useGenerateToken;