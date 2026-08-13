import checkTokenValidity from "./checkTokenValidity.js";
import { setMasterKey } from "../redux-slices/userLoginSlice";
import { resetVaultTimer } from "../session-managers/vaultManager.js";

//updateCredential only updates the web_username
async function updateCredentials(creds,master_pass,key,dispatch) {
  const serverUrl = import.meta.env.VITE_BACKEND_URL;
  const {token} = await checkTokenValidity();
  const { id, web_username} = creds;//id is enough to identify the web_username

  const resp = await fetch(`${serverUrl}/updateCredentials`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization':'Bearer ' + token
    },
    body: JSON.stringify({id, web_username,master_pass,masterKey:key })
  });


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

export default updateCredentials;