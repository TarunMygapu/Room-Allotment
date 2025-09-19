import React from 'react';
import HostelRoomAssignHeader from '../hostel_room_assign_header/HostelRoomAssignHeader';
import HostelRoomAssignForm from '../../roomAssignForm/HostelRoomAssignForm';
import styles from './hostelRoomAssign.module.css';

const HostelRoomAssign = () => {
    return (
        <div className={styles.container}>
            <HostelRoomAssignHeader />
            <HostelRoomAssignForm />
        </div>
    );
};

export default HostelRoomAssign;
