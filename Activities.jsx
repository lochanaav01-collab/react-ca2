import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function Activities() {
    const { state } = useContext(AppContext);

    return (
        <div>
            <h2>Activities</h2>

            {state.activities.map((item) => (
                <div key={item.activityid} data-testid="activity-item">
                    <Link to={`/activities/${item.activityid}`}>
                        {item.name}
                    </Link>
                </div>
            ))}
        </div>
    );
}