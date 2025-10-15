import React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./RoomAccordion.module.css";
import accordianHeader from "../../../assets/hostel_room_allotment/accordian_header.svg";
import rulerIcon from "../../../assets/room_overview_accordian/jam_set-square.svg";
import benchIcon from "../../../assets/room_overview_accordian/lineicons_school-bench-1.svg";
import qrIcon from "../../../assets/room_overview_accordian/iconoir_scan-barcode.svg";
import cctvIcon from "../../../assets/room_overview_accordian/hugeicons_cctv-camera.svg";

const RoomAccordion = ({ expanded, onChange, showCCTV = true }) => {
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
        aria-controls="room-content"
        id="room-content"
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
            <p className={styles.header_text}>Room Overview</p>
          </figure>
        </Typography>
      </AccordionSummary>

      <AccordionDetails id="room-content">
        <Typography component="div">
          <div className={styles.details_box}>
            <div className={styles.info_item}>
              <figure>
                <img src={rulerIcon} alt="Ruler Icon" />
              </figure>
              <div className={styles.info_text}>
                <p className={styles.label}>Room Measurement</p>
                <p className={styles.value}>
                  <b className={styles.bold_value}>1250</b> Sq yrds
                </p>
              </div>
            </div>

            <div className={styles.grid_container}>
              <div className={styles.info_item}>
                <figure>
                  <img src={benchIcon} alt="Bench Icon" />
                </figure>
                <div className={styles.info_text}>
                  <p className={styles.label}>No Of Benches</p>
                  <p className={styles.value}>
                    <b className={styles.bold_value}>20</b>
                  </p>
                </div>
              </div>
              <div className={styles.info_item}>
                <figure>
                  <img src={qrIcon} alt="QR Code Icon" />
                </figure>
                <div className={styles.info_text}>
                  <p className={styles.label}>No of Fans</p>
                  <p className={styles.value}>
                    <b className={styles.bold_value}>20</b>
                  </p>
                </div>
              </div>
            </div>

            {showCCTV && (
              <div className={styles.info_item}>
                <figure>
                  <img src={cctvIcon} alt="CCTV Icon" />
                </figure>
                <div className={styles.info_text}>
                  <p className={styles.label}>CCTV</p>
                  <p className={styles.value}>
                    <b className={styles.bold_value}>Yes</b>
                  </p>
                </div>
              </div>
            )}
          </div>
        </Typography>
      </AccordionDetails>
    </Accordion>
  );
};

export default RoomAccordion;
