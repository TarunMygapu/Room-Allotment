import React from 'react';
import styles from './hostelRoomAssignHeader.module.css';
import LogoIcon from '../../../../assets/hostel_room_allotment/LogoIcon.svg';
import HistoryButton from '../../../../widgets/historybutton/HistoryButton';

const HostelRoomAssignHeader = ({ title = "Hostel Room Assign" }) => {
    return (
        <div className={styles.header}>
            <div className={styles.leftSection}>
                <div className={styles.icon}>
                    <figure className={styles.logoFigure}>
                        <img 
                            src={LogoIcon} 
                            alt="Hostel Room Assign Logo" 
                            className={styles.logoImage}
                        />
                    </figure>
                </div>
                <div className={styles.titleSection}>
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.subtitle}>Get All The Analytics And Growth Rate Of Applications</p>
                </div>
            </div>
            <div className={styles.rightSection}>
                <HistoryButton />
            </div>
        </div>
    );
};

export default HostelRoomAssignHeader;
