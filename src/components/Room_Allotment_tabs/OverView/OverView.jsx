import React, { useState } from 'react';
import Header from '../../../widgets/header/Header';
import SectionHostelNavButtons from '../../section_hostel_nav_buttons/Section_hostel_nav_buttons';
import RoomInfoCard from '../../RoomInfoCard/RoomInfoCard';
import Employee_card from '../../../widgets/employee_card/Employee_card';
import Connector from '../../Connector/Connector';
import styles from './Overview.module.css';
import userIcon from '../../../assets/hostel_room_allotment/employeeIcon.svg';

const OverView = () => {
    const [activeTab, setActiveTab] = useState('Section');

    const handleTabChange = (tabName) => {
        setActiveTab(tabName);
    };

    return (
        <div className={styles.container}>
            <Header title="Room Allotment Over View" />
            <div className={styles.content}>
                <SectionHostelNavButtons onTabChange={handleTabChange} />



                <div className={styles.tabContent}>
                    {activeTab === 'Section' && (
                        <div className={styles.sectionContent}>
                            <RoomInfoCard />
                            <Connector />
                            <Employee_card name="Mahendra Singh"
                                emp_id="HYD 09817298"
                                iconSrc={userIcon}
                                label="Incharge Name"
                                roleText="Section Incharge"
                            />
                        </div>
                    )}
                    {activeTab === 'Hostel' && (
                        <div className={styles.hostelContent}>
                            <RoomInfoCard variant="red" />
                            <Connector />
                            <Employee_card name="Mahendra Singh"
                                emp_id="HYD 09817298"
                                iconSrc={userIcon}
                                label="Incharge Name"
                                roleText="Section Incharge"
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OverView;
