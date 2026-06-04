import logoutUser from "./logout";
import checkTokenValidity from "./checkTokenValidity.js";

const checkLoginStatus = async() => {
    const {token,username} = await checkTokenValidity()

    if(token)//if token is valid
    {
        return username;
    }
    else
    {
        await logoutUser();
        return null;
    }

}

export default checkLoginStatus;