import React from 'react';
import Header from '../../../widgets/header/Header';
import SectionAssignForm from './SectionAssignForm';
import styles from './sectionAssign.module.css';

const SectionAssign = () => {
    return (
        <div className={styles.container}>
            <Header title="Section Assign" />
            <div className={styles.content}>
                <SectionAssignForm />
            </div>
        </div>
    );
};

export default SectionAssign;
