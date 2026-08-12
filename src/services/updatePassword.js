import checkTokenValidity from "./checkTokenValidity.js";

async function updatePassword(id, url, web_username, password, master_password,key) {
  if (!password?.trim()) return 2;

  const serverUrl = import.meta.env.VITE_BACKEND_URL;
  const {token} = await checkTokenValidity();

  const masterKey = key == null ? '' : key;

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
      masterKey:masterKey
    }),
  });

  const data = await resp.json();
  return data.responseCode; // expect 1 on success
}

export default updatePassword;