import React from "react";
import historyTimerIcon from "../../assets/hostel_room_allotment/historyTimmerIcon.svg";
import styles from "./HistoryButton.module.css"
const HistoryButton = () => {
  return (
    <div className={styles.history_button}>
      <p className={styles.history_text}>History</p>
      <figure>
        <img src={historyTimerIcon} />
      </figure>
    </div>
  );
};

export default HistoryButton;