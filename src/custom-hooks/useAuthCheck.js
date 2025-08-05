//generate access/refresh token
import { useEffect,useState } from "react";

const useAuthCheck = ()=>{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    const savedToken = localStorage.getItem('pmjwt');

    const [verified,setVerified] = useState(false);
    const [responseMsg,setResponseMsg] = useState('');
    const [errorMsg,setErrorMsg] = useState('');

    useEffect(()=>{
        const istokenValid = async()=>{
                const resp = await fetch(`${serverUrl}/protected`,{
                    method:'POST',
                    headers:{
                        'Authorization' : 'Bearer ' + savedToken,
                    },
                })
                const data = await resp.json();
                console.log(`isTokenValid: Data from server: ${JSON.stringify(data)}`);
                if(!resp.ok)//access token expired 
                {
                    console.log('Access Token expired')
                    return false;
                }
                else//acess token is still fresh
                {
                    setVerified(true);
                    setResponseMsg('Authorised');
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
                    setVerified(false)
                    setResponseMsg('Login Expired');
                    setErrorMsg('Login Expired');
                }
                else
                {
                    const data = await ref.json()//server sent a new access token
                    console.log(`refreshToken: Data from server: ${JSON.stringify(data)}`);
                    localStorage.setItem('pmjwt',data.token)
                    istokenValid();
                }
            }
            
            const tokenVerifyandRefresh = async()=>{
                const isValid = await istokenValid();
                if(!isValid)//if access token has expired, generate new access token with refresh token
                    await refreshToken()
            }
    
            tokenVerifyandRefresh()
    
    },[])
    return [verified,responseMsg,errorMsg];
}

export default useAuthCheck;