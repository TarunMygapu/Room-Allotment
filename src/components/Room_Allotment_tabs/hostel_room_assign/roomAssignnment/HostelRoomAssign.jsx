import React from 'react';
import Header from '../../../../widgets/header/Header';
import HostelRoomAssignForm from '../../../roomAssignForm/HostelRoomAssignForm';
import styles from './hostelRoomAssign.module.css';

const HostelRoomAssign = () => {
    return (
        <div className={styles.container}>
            <Header title="Hostel Room Assign" />
            <div className={styles.content}>
                <HostelRoomAssignForm />
            </div>
        </div>
    );
};

export default HostelRoomAssign;
