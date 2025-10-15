import React from 'react';
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from './availabilityAccordion.module.css';
import SingleBedIcon from '../../../assets/hostel_room_allotment/singleBed.svg';
import DoubleBedIcon from '../../../assets/hostel_room_allotment/doubleBed.svg';
import BunkBedIcon from '../../../assets/hostel_room_allotment/bunkBed.svg';
import DoubleBunkBedIcon from '../../../assets/hostel_room_allotment/doubleBunkBed.svg';
import accordianHeader from '../../../assets/hostel_room_allotment/accordian_header.svg';
import bedIcon from '../../../assets/hostel_room_allotment/bed.svg';

const AvailabilityAccordion = ({ expanded, onChange }) => {

    const bedTypes = [
        { type: 'single', icon: SingleBedIcon, count: 15 },
        { type: 'double', icon: DoubleBedIcon, count: 15 },
        { type: 'bunk', icon: BunkBedIcon, count: 15 },
        { type: 'doubleBunk', icon: DoubleBunkBedIcon, count: 15 }
    ];

    return (
        <Accordion
            expanded={expanded}
            onChange={onChange}
            sx={{
                "& .MuiAccordionDetails-root ": { padding: "0px 16px 16px" },
                "&&": {
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                    borderRadius: "10px",
                    border: "1px solid #E6E4F0",
                    background: "rgba(255, 255, 255, 1)",
                    backdropFilter: "blur(9.100000381469727px)",
                    margin: "0px",
                },
                "&::before": { display: "none" },
                "& .MuiButtonBase-root": {
                    alignItems: "start",
                    padding: "15px 18px 0px 18px",
                    minHeight: "50px",
                },
                "&.Mui-expanded": {
                    borderRadius: "10px",
                    border: "1px solid #B4BCFF",
                    background: "rgba(255, 255, 255, 0.30)",
                    boxShadow: "0 8px 16px 0 rgba(0, 0, 0, 0.14), 0 0 2px 0 rgba(0, 0, 0, 0.12)",
                    backdropFilter: "blur(9.100000381469727px)",
                    margin: "0px",
                },
            }}
        >
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="availability-content"
                id="availability-content"
                sx={{
                    "& .MuiAccordionSummary-content": { margin: "0px !important" },
                    "&.Mui-expanded .MuiAccordionSummary-content": {
                        margin: "0px !important",
                    },
                }}
            >
                <Typography component="span">
                    <figure>
                        <img src={accordianHeader} alt="Header Icon" />
                        <p className={styles.header_text}>Availability</p>
                    </figure>
                </Typography>
            </AccordionSummary>

            <AccordionDetails id="availability-content">
                <Typography component="div">
                    <div className={styles.availabilityContent}>
                        <div className={styles.totalBedsSection}>
                            <div className={styles.totalBedsBox}>
                                <figure>
                                    <img src={bedIcon} alt="Total Beds" className={styles.totalBedsIcon} />
                                </figure>
                                <div className={styles.totalBedsText}>
                                    <span className={styles.totalBedsLabel}>Total Beds</span>
                                    <span className={styles.totalBedsCount}>27 Beds</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.bedTypesSection}>
                            {bedTypes.map((bedType, index) => (
                                <div key={index} className={styles.bedTypeRow}>
                                    <img src={bedType.icon} alt={bedType.type} className={styles.bedTypeIcon} />
                                    <div className={styles.bedTypeDot}></div>
                                    <span className={styles.bedTypeCount}>{bedType.count} Beds</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Typography>
            </AccordionDetails>
        </Accordion>
    );
};

export default AvailabilityAccordion;
