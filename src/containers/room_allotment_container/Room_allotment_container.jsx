import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import styles from './Room_allotment_container.module.css';
import RoomAllotmentNavigationContainer from '../room_allotment_navigation_container/Room_allotment_navigation_container';
import GeneralInformationContainer from '../generalInformation_container/GeneralInformation_container';
import OverView from '../../components/Room_Allotment_tabs/overView/OverView';
import HostelRoomAssign from '../../components/Room_Allotment_tabs/hostel_room_assign/roomAssignnment/HostelRoomAssign';
import SectionAssign from '../../components/Room_Allotment_tabs/section_assign/SectionAssign';

const RoomAllotmentContainer = () => {
    const location = useLocation();
    
    // Determine if availability should be shown based on current route
    const showAvailability = location.pathname === '/hostel-room-assign';
    const showRoom = location.pathname !== '/overview';
    
    return (
        <div className={styles.room_allotment_tab}>
            <div className={styles.room_allotment_tab_left}>
                <RoomAllotmentNavigationContainer />
                <div className={styles.contentArea}>
                    <Routes>
                        <Route path="/" element={<Navigate to="/overview" replace />} />
                        <Route path="/overview" element={<OverView />} />
                        <Route path="/hostel-room-assign" element={<HostelRoomAssign />} />
                        <Route path="/section-assign" element={<SectionAssign />} />
                    </Routes>
                </div>
            </div>
            <div className={styles.room_allotment_tab_right}> 
                <GeneralInformationContainer 
                    showAvailability={showAvailability} 
                    showRoom={showRoom} 
                />
            </div>
        </div>
    );
};

export default RoomAllotmentContainer;