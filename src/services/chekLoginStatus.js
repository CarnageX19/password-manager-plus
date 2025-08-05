import useAuthCheck from "../custom-hooks/useAuthCheck";

const checkLoginStatus = () => {
    const [istokenValid, responseMsg, errorMsg, username,loading] = useAuthCheck()
}

export default checkLoginStatus;