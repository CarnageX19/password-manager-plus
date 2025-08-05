import { useEffect, useState } from "react";
import authCheck from "../services/authCheck";

function Protected()
{
    
    
    const [response,setResponse] = useState('');
    const [error,setError] = useState('');
    const [loading,setLoading] = useState(true);
    const [username,setUsername]  = useState('');

    useEffect(()=>{
        const checkAuth = async()=>{
            const [verified,r,e,u,l] = await authCheck();
            if(!l)
            {
                setResponse(r);
                setError(e);
                setLoading(l);
                setUsername(u);
            }
        }

        checkAuth();
    },[])
    if(loading)
        return (<p> Loading...</p>)
    else
        return(
            <div>
                <p>{response == 1 ? `Welcome ${username}`:`error`}</p>
                <p style={{color:'red'}}>{error}</p>
            </div>
        )
}

export default Protected;