import React, { useState } from 'react';
import styles from './sectionAssignForm.module.css';
import Dropdown from '../../../widgets/Dropdown/Dropdown';
import Button from '../../../widgets/Button/Button.js';

const SectionAssignForm = () => {
    const [formData, setFormData] = useState({
        academicYear: '2024-2025',
        campus: '',
        building: '',
        floor: '',
        roomType: '',
        section: ''
    });

    const handleDropdownChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAssignSection = () => {
        console.log('Form Data:', formData);
        alert('Section Assigned (simulated)! Check console for details.');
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
            name: 'section',
            label: 'Section',
            options: ['Section A', 'Section B', 'Section C', 'Section D', 'Section E'],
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

            <div className={styles.buttonContainer}>
                <Button
                    buttonname="Assign Section"
                    righticon="→"
                    onClick={handleAssignSection}
                    variant="primary"
                    type="submit"
                />
            </div>
        </div>
    );
};

export default SectionAssignForm;
