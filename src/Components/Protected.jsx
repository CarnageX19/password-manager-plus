import { useEffect, useState } from "react";
import useAuthCheck from "../custom-hooks/useAuthCheck";

function Protected()
{
    const [verified,r,e,u,loading] = useAuthCheck()
    
    const [response,setResponse] = useState('');
    const [error,setError] = useState('');

    useEffect(()=>{
        if(!loading)
        {
            setError(e)
            setResponse(r==0 ? `Token expired` : `Welcome ${u}`)
        }
    },[r,e,u,loading])
    if(loading)
        return (<p> Loading...</p>)
    else
        return(
            <div>
                <p>{response}</p>
                <p style={{color:'red'}}>{error}</p>
            </div>
        )
}

export default Protected;