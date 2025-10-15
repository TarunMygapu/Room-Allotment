import React, { useState } from 'react';
import AvailabilityAccordion from '../../components/accordion/availability/AvailabilityAccordion';
import RoomAccordion from '../../components/accordion/room_overview/RoomAccordion';
import headerIcon from '../../assets/hostel_room_allotment/accordian_container_header_icon.svg';
import styles from './GeneralInformation_container.module.css';

const GeneralInformationContainer = ({ showAvailability = true, showRoom = true }) => {
    const [availabilityExpanded, setAvailabilityExpanded] = useState(false);
    const [roomExpanded, setRoomExpanded] = useState(false);

    const handleAvailabilityChange = (panel) => (event, isExpanded) => {
        setAvailabilityExpanded(isExpanded);
        if (isExpanded) {
            setRoomExpanded(false); // Close room accordion when availability opens
        }
    };

    const handleRoomChange = (panel) => (event, isExpanded) => {
        setRoomExpanded(isExpanded);
        if (isExpanded) {
            setAvailabilityExpanded(false); // Close availability accordion when room opens
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <figure>
                    <img src={headerIcon} alt="Accordion header" />
                    <p className={styles.header_text}>General Information</p>
                </figure>
            </div>
            
            <div className={styles.accordionContainer}>
                {showAvailability && (
                    <AvailabilityAccordion 
                        expanded={availabilityExpanded === true}
                        onChange={handleAvailabilityChange(true)}
                    />
                )}
                
                {showRoom && (
                    <RoomAccordion 
                        expanded={roomExpanded === true}
                        onChange={handleRoomChange(true)}
                        showCCTV={!showAvailability}
                    />
                )}
            </div>
        </div>
    );
};

export default GeneralInformationContainer;