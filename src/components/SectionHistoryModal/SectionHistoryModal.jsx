import React, { useState } from 'react';
import styles from './SectionHistoryModal.module.css';
import Button from '../../widgets/Button/Button.js';
import ApplicationSearchBar from '../../widgets/ApplicationSearchBar/ApplicationSearchBar';

const SectionHistoryModal = ({ isOpen, onClose }) => {
  const [searchValue, setSearchValue] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);

  const historyData = [
    { id: 1, admissionYear: '2014-2015', branch: 'Guntur', class: '8', section: 'A', incharge: 'Gardens Branch', rollNo: '908765' },
    { id: 2, admissionYear: '2014-2015', branch: 'Guntur', class: '9', section: 'B', incharge: 'Gardens Branch', rollNo: '908765' },
    { id: 3, admissionYear: '2014-2015', branch: 'Guntur', class: '10', section: 'C', incharge: 'Gardens Branch', rollNo: '908765' },
    { id: 4, admissionYear: '2014-2015', branch: 'Guntur', class: 'Inter 1', section: '8A', incharge: 'Gardens Branch', rollNo: '908765' },
    { id: 5, admissionYear: '2014-2015', branch: 'Guntur', class: 'Inter 2', section: '8B', incharge: 'Gardens Branch', rollNo: '908765' },
  ];

  const handleSearch = (value) => {
    console.log('Searching for:', value);
  };

  const handleExport = () => {
    console.log('Exporting data...');
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(historyData.map(item => item.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const isAllSelected = selectedRows.length === historyData.length;
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < historyData.length;

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.titleSection}>
            <h2 className={styles.title}>Section History</h2>
            <p className={styles.subtitle}>Complete list of section History</p>
          </div>
          <button className={styles.closeButton} onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Action Bar */}
        <div className={styles.actionBar}>
          <Button
            buttonname="Export"
            lefticon="↑"
            onClick={handleExport}
            variant="primary"
            type="button"
          />
          <ApplicationSearchBar
            placeholder="Search for anything"
            value={searchValue}
            onChange={setSearchValue}
            onSearch={handleSearch}
          />
        </div>

        {/* Table */}
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.checkboxColumn}>
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={input => {
                      if (input) input.indeterminate = isIndeterminate;
                    }}
                    onChange={handleSelectAll}
                    className={styles.checkbox}
                  />
                </th>
                <th>ADMISSION YEAR</th>
                <th>BRANCH</th>
                <th>CLASS</th>
                <th>SECTION</th>
                <th>INCHARGE</th>
                <th>ROLL NO</th>
              </tr>
            </thead>
            <tbody>
              {historyData.map((row) => (
                <tr key={row.id}>
                  <td className={styles.checkboxColumn}>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row.id)}
                      onChange={() => handleSelectRow(row.id)}
                      className={styles.checkbox}
                    />
                  </td>
                  <td>{row.admissionYear}</td>
                  <td>{row.branch}</td>
                  <td>{row.class}</td>
                  <td>{row.section}</td>
                  <td>{row.incharge}</td>
                  <td>{row.rollNo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SectionHistoryModal;
