import checkTokenValidity from "../services/checkTokenValidity.js"
const serverUrl = import.meta.env.VITE_BACKEND_URL;
import { setMasterKey } from "../redux-slices/userLoginSlice";
import { resetVaultTimer } from "../session-managers/vaultManager.js";

async function deleteCredential(id, url,master_pass,key,dispatch)
{
    const {token} = await checkTokenValidity();
    const resp = await fetch(`${serverUrl}/deleteCredentials`,{
        method:'POST',
        headers:{
            'Content-Type':'application/json',
            'Authorization':'Bearer '+ token,
        },
        body:JSON.stringify({id:id,url:url,master_pass:master_pass,masterKey:key})
    })

    const {responseCode,masterKey,message} = await resp.json();
    
    if(responseCode == 1)
    {
      if(masterKey!=null)
          dispatch(setMasterKey(masterKey));
        resetVaultTimer(dispatch);
        //reset Timer upon recieving masterKey:
        //reference to redux dispatch is sent to resetVaultTimer, so that it knows what to call when timer expires aka dispatch(lockVault())
    }
    return {responseCode,message};
    // expect 1 on success
}

export default deleteCredential;