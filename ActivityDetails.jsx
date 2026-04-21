import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function ActivityDetails() {
    const { id } = useParams();
    const { state } = useContext(AppContext);

    const activity = state.activities.find(
        (a) => String(a.activityid) === id
    );

    if (!activity) return <div>Not Found</div>;

    return (
        <div>
            <h2>{activity.name}</h2>
            <p>Steps: {activity.steps}</p>
            <p>Calories: {activity.caloriesBurned}</p>
            <p>Workout: {activity.workoutMinutes}</p>
        </div>
    );
}