import checkTokenValidity from "./checkTokenValidity.js";

async function updateCredentials(creds,key) {
  const serverUrl = import.meta.env.VITE_BACKEND_URL;
  const {token} = await checkTokenValidity();
  const { id, web_username, password, master_pass } = creds;

  const masterKey = key == null ? '' : key;

  const resp = await fetch(`${serverUrl}/updateCredentials`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization':'Bearer ' + token
    },
    body: JSON.stringify({id, web_username, password, master_pass,masterKey })
  });

  const data = await resp.json();
  return {responseCode:data.responseCode,masterKey:data.masterKey}; // expect 1 on success
}

export default updateCredentials;