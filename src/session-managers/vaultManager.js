import { lockVault } from "../redux-slices/userLoginSlice";
const timeout = Number(import.meta.env.VITE_VAULT_UNLOCK_TIMEOUT_MS);

//resets timer for masterKey expiration
//as well as tells when to expire timer to any caller
//currently used by UI to display lock countdown

let timeoutId = null;

//instead of sending time left to the listener
//will send when to expire the timer
//and the caller can create its own timer till expiresAt
let expiresAt = null;

const listeners = new Set();

export function startVaultTimer(dispatch)
{
    resetVaultTimer(dispatch);
}

export function resetVaultTimer(dispatch)
{
    clearVaultTimer();

    expiresAt = Date.now() + timeout;

    timeoutId = setTimeout(() => {
        dispatch(lockVault());

        expiresAt = null;
        timeoutId = null;

        notifyListeners();
    }, timeout);

    //notify listener to update timer
    notifyListeners();
    //the notify listener function is basically whatever function the listener passes to the vaultManager
}

export function clearVaultTimer()
{
    if (timeoutId !== null)
    {
        clearTimeout(timeoutId);
        timeoutId = null;
    }

    expiresAt = null;
    notifyListeners();
}

export function getVaultRemainingTime()
{
    if (expiresAt === null)
        return 0;

    return Math.max(0, expiresAt - Date.now());
}

//the notify listener function is basically calls whatever function the listener passes to the vaultManager
function notifyListeners()
{
    //loop to all listeners if any
    listeners.forEach(listener => listener());
    //calls the function sent by the listener like updateTimer()
}

export function subscribeVaultTimer(listener)
{
    //add function reference sent by listeners in the listeners set
    listeners.add(listener);

    //return function reference to delete the listener to the listeners
    //this way listener can unsubscribe to the timer
    return () => {
        listeners.delete(listener);
    };
}