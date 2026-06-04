import checkTokenValidity from "./checkTokenValidity.js";

async function updateCredentials(creds) {
  const serverUrl = import.meta.env.VITE_BACKEND_URL;
  const {token} = await checkTokenValidity();
  const { id, web_username, password, master_pass } = creds;

  const resp = await fetch(`${serverUrl}/updateCredentials`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization':'Bearer ' + token
    },
    body: JSON.stringify({id, web_username, password, master_pass })
  });

  const data = await resp.json();
  return data.responseCode; // expect 1 on success
}

export default updateCredentials;