import checkTokenValidity from "./checkTokenValidity.js";
import { setMasterKey } from "../redux-slices/userLoginSlice";
import { resetVaultTimer } from "../session-managers/vaultManager.js";

async function getPassword(id,masterPin,key,dispatch)
{
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    const {token} = await checkTokenValidity();
    const resp = await fetch(`${serverUrl}/getPassword`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer '+token,
        },
        body:JSON.stringify({id:id,masterPin:masterPin,masterKey:key})
    })

    const {responseCode,password,masterKey,message} = await resp.json();

    if(responseCode == 1)
    {
        if(masterKey!=null)
            dispatch(setMasterKey(masterKey));
        resetVaultTimer(dispatch);
        //reset Timer upon recieving masterKey:
        //reference to redux dispatch is sent to resetVaultTimer, so that it knows what to call when timer expires aka dispatch(lockVault())
    }
    return {responseCode,password,masterKey,message};
}

export default getPassword;