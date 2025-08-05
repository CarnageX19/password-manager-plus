//generate access/refresh token, returns 1 if refresh token is valid, 0 if expired

const useAuthCheck = async ()=>{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;

    let verified = false;
    let response = '';
    let errorMsg = '';
    let username = '';
    let loading = true;

    const istokenValid = async()=>{
        const savedToken = localStorage.getItem('pmjwt');
        const resp = await fetch(`${serverUrl}/protected`,{
            method:'POST',
            headers:{
                'Authorization' : 'Bearer ' + savedToken,
            },
        })

        if(!resp.ok)//access token expired 
        {
            return false;
        }
        else//acess token is still fresh
        {
            const data = await resp.json()
            verified=true;
            response=1;
            username = data.username;
            return true;
        }
    }
    
    const refreshToken = async()=>{//its called if access token is expired
        const ref = await fetch(`${serverUrl}/refresh`,{
            method:'POST',
            credentials:'include', //send the cookie to the server to verify and generate new access token
        })
        if(!ref.ok)//refresh token also expired
        {
            verified=false;
            response=0;
            errorMsg = 'Login Expired'
        }
        else
        {
            const data = await ref.json()//server sent a new access token
            console.log(`refreshToken: Data from server: ${JSON.stringify(data)}`);
            localStorage.setItem('pmjwt',data.token)
            await istokenValid();
        }
    }
            
    const tokenVerifyandRefresh = async()=>{
    const isValid = await istokenValid();
        if(!isValid)//if access token has expired, generate new access token with refresh token
            await refreshToken()
        loading = false;
    }
    
    await tokenVerifyandRefresh()
    return [verified,response,errorMsg,username,loading];
}

export default useAuthCheck;