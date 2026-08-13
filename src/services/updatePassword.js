import checkTokenValidity from "./checkTokenValidity.js";
import { setMasterKey } from "../redux-slices/userLoginSlice";
import { resetVaultTimer } from "../session-managers/vaultManager.js";

async function updatePassword(id, url, web_username, password, master_password,key,dispatch) {
  if (!password?.trim()) 
    return {responseCode:2,masterKey:null,message:'Password Empty'};

  const serverUrl = import.meta.env.VITE_BACKEND_URL;
  const {token} = await checkTokenValidity();

  const resp = await fetch(`${serverUrl}/updatePassword`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json", 
      "Authorization":"Bearer "+token,
    },
    body: JSON.stringify({
      id:id,
      url:url,
      web_username:web_username,
      password:password,
      master_pass: master_password,
      masterKey:key
    }),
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

export default updatePassword;