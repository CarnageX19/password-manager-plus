const logout = async() => {
    console.log('Trying to logout');
    const serverUrl = import.meta.env.VITE_BACKEND_URL;
    const response = await fetch(`${serverUrl}/logout`,{
        method:'POST',
        credentials:'include',
    })
    if(response.ok)
    {
        localStorage.removeItem('pmjwt');
        return true;
    }
    else
    {
        console.log("Failed to logout");
        return false;
    }
}

export default logout;