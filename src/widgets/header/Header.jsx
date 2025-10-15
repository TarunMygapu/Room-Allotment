import React, { useState } from 'react';
import styles from './Header.module.css';
import LogoIcon from '../../assets/hostel_room_allotment/LogoIcon.svg';
import HistoryButton from '../historybutton/HistoryButton';
import SectionHistoryModal from '../../components/SectionHistoryModal/SectionHistoryModal';

const Header = ({ title = "Default Title" }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleHistoryClick = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <div className={styles.header}>
                <div className={styles.leftSection}>
                    <div className={styles.icon}>
                        <figure className={styles.logoFigure}>
                            <img 
                                src={LogoIcon} 
                                alt="Header Logo" 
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
                    <HistoryButton onClick={handleHistoryClick} />
                </div>
            </div>
            <SectionHistoryModal 
                isOpen={isModalOpen} 
                onClose={handleCloseModal} 
            />
        </>
    );
};

export default Header;
