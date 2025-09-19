import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Room_allotment_navigation_container.module.css";

const RoomAllotmentNavigationContainer = () => {
    const tabs = [
        { label: "Over View", path: "/overview" },
        { label: "Hostel Room Assign", path: "/hostel-room-assign" },
        { label: "Section Assign", path: "/section-assign" }
    ];

    return (
        <div className={styles.container}>
            <ul className={styles.tabNavigation}>
                {tabs.map((tab) => (
                    <NavLink
                        key={tab.label}
                        to={tab.path}
                        className={({ isActive }) =>
                            `${styles.tab} ${isActive ? styles.activeTab : ""}`
                        }
                    >
                        <span className={styles.tabLabel}>
                            {tab.label}
                        </span>
                    </NavLink>
                ))}
            </ul>
        </div>
    );
};

export default RoomAllotmentNavigationContainer;