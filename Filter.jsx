import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Filter() {
    const { state } = useContext(AppContext);
    const [query, setQuery] = useState("");

    const filtered = state.activities.filter(a =>
        a.name?.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div>
            <h2>Filter Activities</h2>

            <input
                data-testid="filter-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            {filtered.map(item => (
                <div key={item.activityid} data-testid="activity-item">
                    {item.name}
                </div>
            ))}
        </div>
    );
}