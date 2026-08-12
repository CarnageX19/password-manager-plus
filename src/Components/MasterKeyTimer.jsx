import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {getVaultRemainingTime,subscribeVaultTimer} from "../session-managers/vaultManager";
import "../Styles/Timer.css";
import { FaLock, FaLockOpen } from "react-icons/fa";

function MasterKeyTimer()
{
    const masterKey = useSelector(state => state.userLoggedIn.masterKey);

    const [remaining, setRemaining] = useState(getVaultRemainingTime());

    useEffect(() => {
        //updateTimer will be passed to subscribeVaultTimer, and will be called by the vaultManager, everytime timer resets or expires
        const updateTimer = () => {
            setRemaining(getVaultRemainingTime());
        };

        updateTimer();

        //pass updateTimer to vaultTimer, vaultTimer passes listener deletion (unsubscribe)
        const unsubscribe = subscribeVaultTimer(updateTimer);

        const intervalId = setInterval(updateTimer, 1000);

        //upon next mount, unsubscribe from old timer (basically delete old listener)
        //and delete old timer
        return () => {
            unsubscribe();
            clearInterval(intervalId);
        };
    }, []);//called on first mount

    const unlocked = masterKey != null;

    const totalSeconds = Math.ceil(remaining / 1000);

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const formattedTime =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    return (
        <div className={`vault-timer ${unlocked ? "unlocked" : "locked"}`}>
            <span className="vault-icon">
                {unlocked ? <FaLockOpen /> : <FaLock />}
            </span>

            <span className="vault-status">
                {unlocked ? "Unlocked" : "Locked"}
            </span>

            {unlocked && (
                <span className="vault-countdown">
                    {formattedTime}
                </span>
            )}
        </div>
    );
}

export default MasterKeyTimer;