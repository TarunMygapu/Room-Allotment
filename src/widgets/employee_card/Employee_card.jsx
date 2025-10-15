import React from "react";
import styles from "./Employee_card.module.css";
import callIcon from "../../assets/hostel_room_allotment/call_icon.svg";
import mailIcon from "../../assets/hostel_room_allotment/mail_icon.svg";
import busIcon from "../../assets/hostel_room_allotment/bus_icon.svg";
import rightDividerIcon from "../../assets/hostel_room_allotment/right_divider_icon.svg";
import leftDividerIcon from "../../assets/hostel_room_allotment/left_divider_icon.svg";

const Employee_card = ({name,emp_id}) => {
  return (
    <div className={styles.card_wrapper}>
      <div className={styles.driver_box}>
        <div className={styles.left_section}>
          <figure className={styles.bus_icon}>
            <img src={busIcon} />
          </figure>
          <div>
            <p className={styles.driver_details}>Incharge Name</p>
            <p className={styles.driver_name}>{name}</p>
            <p className={styles.driver_details}>{emp_id}</p>
          </div>
        </div>
        <div className={styles.right_section}>
          <figure>
            <img src={callIcon} />
          </figure>
          <figure>
            <img src={mailIcon} />
          </figure>
        </div>
      </div>
      <div className={styles.blue_divider}>
        <figure>
          <img src={leftDividerIcon} />
        </figure>
        <p className={styles.divider_text}>Section Incharge</p>
        <figure>
          <img src={rightDividerIcon} />
        </figure>
      </div>
    </div>
  );
};

export default Employee_card;
