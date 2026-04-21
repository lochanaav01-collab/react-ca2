import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Stats() {
    const { state } = useContext(AppContext);

    const totalActivities = state.activities.length;

    const goalAchievedCount = state.activities.filter(
        a => a.goalAchieved === true
    ).length;

    const goalNotAchievedCount = state.activities.filter(
        a => a.goalAchieved === false
    ).length;

  
    window.appState = {
        totalActivities,
        goalAchievedCount,
        goalNotAchievedCount
    };

    return (
        <div>
            <h2>Stats</h2>

            <div data-testid="total-activities">
                {totalActivities}
            </div>

            <div data-testid="goal-achieved">
                {goalAchievedCount}
            </div>

            <div data-testid="goal-not-achieved">
                {goalNotAchievedCount}
            </div>
        </div>
    );
}