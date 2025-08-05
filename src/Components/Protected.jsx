import { useEffect, useState } from "react";
import useAuthCheck from "../custom-hooks/useAuthCheck";

function Protected()
{
    const [verified,r,e] = useAuthCheck()
    
    const [response,setResponse] = useState('');
    const [error,setError] = useState('')

    useEffect(()=>{
        setError(e)
        setResponse(r)
    },[r,e])
    return(
        <div>
            <p>{response}</p>
            <p style={{color:'red'}}>{error}</p>
        </div>
    )
}

export default Protected;