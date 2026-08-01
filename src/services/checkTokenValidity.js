import logout from "../services/logout.js"

const checkTokenValidity = async ()=>{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;   
    
    const savedToken  = localStorage.getItem('pmjwt');
    const validate = await fetch(`${serverUrl}/protected`,{
        method:'POST',
        headers:{
            'Authorization':'Bearer '+savedToken,
        }
    })

    const response = await validate.json();

    if(!validate.ok)//token issue
    {
        const errorCode = response.code;
        if(errorCode == 'TOKEN_EXPIRED')
        {
            //refresh
            const newTokenRequest = await fetch(`${serverUrl}/refresh`,{
                method:'POST',
                credentials:'include'
            })

            const newTokenResponse = await newTokenRequest.json();
            
            if(!newTokenRequest.ok)//refresh token expired
            {
                await logout(); 
                throw new Error('AUTH_EXPIRED')
            }
            else//new access token generated
            {
                localStorage.setItem('pmjwt',newTokenResponse.token)
                return await checkTokenValidity();//new token set rerun checkTokenValidity()
            }

        }
        else//tampered token, no token or no auth header
        {
            await logout();
            throw new Error('AUTH_INVALID')
        }
    }
    else
    {
        return {username:response.username, token:savedToken};
    }
}

export default checkTokenValidity;