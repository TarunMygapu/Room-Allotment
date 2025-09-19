import React, { useState } from 'react';
import styles from './hostelRoomAssignForm.module.css';
import Dropdown from '../../../widgets/Dropdown/Dropdown';
import Button from '../../../widgets/Button/Button';

const HostelRoomAssignForm = () => {
    const [formData, setFormData] = useState({
        academicYear: '2024-2025',
        campus: '',
        building: '',
        floor: '',
        roomType: '',
        roomNo: '',
        bathroomType: '',
        bedType: 'bunk',
        bedPosition: ''
    });

    const handleDropdownChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAssignRoom = () => {
        console.log('Form Data:', formData);
        alert('Room Assigned (simulated)! Check console for details.');
    };

    const handleBedTypeChange = (bedType) => {
        setFormData(prev => ({
            ...prev,
            bedType,
            bedPosition: '' // Reset bed position when bed type changes
        }));
    };

    const handleBedPositionChange = (bedPosition) => {
        setFormData(prev => ({
            ...prev,
            bedPosition
        }));
    };

        // Dropdown configuration
        const dropdownConfigs = [
            {
                name: 'academicYear',
                label: 'Academic Year',
                options: ['2024-2025', '2023-2024'],
                searchable: false
            },
            {
                name: 'campus',
                label: 'Campus',
                options: ['Main Campus', 'North Campus', 'South Campus'],
                searchable: true
            },
            {
                name: 'building',
                label: 'Building Name',
                options: ['Building A', 'Building B', 'Building C', 'Building D'],
                searchable: true
            },
            {
                name: 'floor',
                label: 'Floor',
                options: ['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor'],
                searchable: true
            },
            {
                name: 'roomType',
                label: 'Room Type',
                options: ['AC', 'Non AC'],
                searchable: true
            },
            {
                name: 'roomNo',
                label: 'Room No',
                options: ['101', '102', '103', '201', '202', '203', '301', '302', '303'],
                searchable: true
            },
            {
                name: 'bathroomType',
                label: 'Bathroom Type',
                options: ['Attached', 'Non Attached'],
                searchable: true
            }
        ];

        // Group dropdowns into rows of 2
        const groupedDropdowns = [];
        for (let i = 0; i < dropdownConfigs.length; i += 2) {
            groupedDropdowns.push(dropdownConfigs.slice(i, i + 2));
        }

        return (
            <div className={styles.formContainer}>
                {groupedDropdowns.map((row, rowIndex) => (
                    <div key={rowIndex} className={styles.grid}>
                        {row.map((config) => (
                            <Dropdown
                                key={config.name}
                                dropdownname={config.label}
                                results={config.options}
                                value={formData[config.name]}
                                name={config.name}
                                onChange={handleDropdownChange}
                                dropdownsearch={config.searchable}
                            />
                        ))}
                    </div>
                ))}

            <div className={styles.bedSelectionSection}>
                <div className={styles.bedTypeGroup}>
                    <label className={styles.label}>Bed Type</label>
                    <div className={styles.bedTypeOptions}>
                        <div
                            className={`${styles.bedTypeIcon} ${formData.bedType === 'single' ? styles.selected : ''}`}
                            onClick={() => handleBedTypeChange('single')}
                        >
                            <div className={styles.bedIconSingle}></div>
                        </div>
                        <div
                            className={`${styles.bedTypeIcon} ${formData.bedType === 'double' ? styles.selected : ''}`}
                            onClick={() => handleBedTypeChange('double')}
                        >
                            <div className={styles.bedIconDouble}></div>
                        </div>
                        <div
                            className={`${styles.bedTypeIcon} ${formData.bedType === 'bunk' ? styles.selected : ''}`}
                            onClick={() => handleBedTypeChange('bunk')}
                        >
                            <div className={styles.bedIconBunk}></div>
                        </div>
                        <div
                            className={`${styles.bedTypeIcon} ${formData.bedType === 'doubleBunk' ? styles.selected : ''}`}
                            onClick={() => handleBedTypeChange('doubleBunk')}
                        >
                            <div className={styles.bedIconDoubleBunk}></div>
                        </div>
                    </div>
                </div>

                <div className={styles.ybIcon}>YB</div>

                <div className={styles.selectBedGroup}>
                    <label className={styles.label}>Select Bed</label>
                    <div className={styles.selectBedOptions}>
                        <div
                            className={`${styles.selectBedOption} ${formData.bedPosition === 'upper' ? styles.selected : ''}`}
                            onClick={() => handleBedPositionChange('upper')}
                        >
                            <div className={styles.bedIconSmall}></div>
                            <span>Upper</span>
                        </div>
                        <div
                            className={`${styles.selectBedOption} ${formData.bedPosition === 'lower' ? styles.selected : ''}`}
                            onClick={() => handleBedPositionChange('lower')}
                        >
                            <div className={styles.bedIconSmall}></div>
                            <span>Lower</span>
                        </div>
                    </div>
                </div>
            </div>

            <Button
                buttonname="Assign Room"
                righticon="→"
                onClick={handleAssignRoom}
                variant="primary"
                width="fit-content"
            />
        </div>
    );
};

export default HostelRoomAssignForm;
