import logoutUser from "./logout";
import authCheck from "./authCheck"

const checkLoginStatus = async() => {
    const [istokenValid, responseMsg, errorMsg, username,loading] = await authCheck()

    if(istokenValid)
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