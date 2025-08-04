import { useEffect, useState } from "react";

function Protected()
{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    const savedToken = localStorage.getItem('pmjwt');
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
                return false;
            }
            else
                setResponse(data.message)
        }

        const refreshToken = async()=>{//its called if access token is expired
            const ref = await fetch(`${serverUrl}/refresh`,{
                method:'POST',
                credentials:'include', //send the cookie to the server to verify and generate new access token
            })
            if(!ref.ok)//refresh token also expired
                setError(ref.message)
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
    
    const [response,setResponse] = useState("");
    const [error, setError] = useState("")
    return(
        <div>
            <p>{response}</p>
            <p style={{color:'red'}}>{error}</p>
        </div>
    )
}

export default Protected;