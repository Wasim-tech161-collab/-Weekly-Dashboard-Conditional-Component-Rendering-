import React, { useState } from 'react';

function Marksheet() {
  // 1. State setup for the 3 subjects
  const [english, setEnglish] = useState(0);
  const [math, setMath] = useState(0);
  const [computer, setComputer] = useState(0);

  // 2. Calculations
  const totalMarks = Number(english) + Number(math) + Number(computer);
  const percentage = (totalMarks / 300) * 100;

  // 3. IF-ELSE Condition Logic
  let overallResult = "";
  let statusBackgroundColor = "";
  let statusTextColor = "";

  if (english < 40 || math < 40 || computer < 40) {
    overallResult = "Fail ❌";
    statusBackgroundColor = "#fde8e8"; // Light red
    statusTextColor = "#e11d48";        // Dark red text
  } else {
    overallResult = "Pass 🎉";
    statusBackgroundColor = "#ecfdf5"; // Light green
    statusTextColor = "#059669";        // Dark green text
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>Student Marksheet</h2>
          <p style={styles.subtitle}>Pass/Fail Evaluation (Pass Mark: 40)</p>
          <hr style={styles.divider} />
        </div>

        {/* Inputs */}
        <div style={styles.inputGroup}>
          <div style={styles.inputBox}>
            <label style={styles.label}>English</label>
            <input 
              type="number" 
              min="0" 
              max="100" 
              value={english} 
              onChange={(e) => setEnglish(e.target.value)} 
              style={styles.input}
            />
          </div>

          <div style={styles.inputBox}>
            <label style={styles.label}>Mathematics</label>
            <input 
              type="number" 
              min="0" 
              max="100" 
              value={math} 
              onChange={(e) => setMath(e.target.value)} 
              style={styles.input}
            />
          </div>

          <div style={styles.inputBox}>
            <label style={styles.label}>Computer Science</label>
            <input 
              type="number" 
              min="0" 
              max="100" 
              value={computer} 
              onChange={(e) => setComputer(e.target.value)} 
              style={styles.input}
            />
          </div>
        </div>

        {/* Scores Summary */}
        <div style={styles.summarySection}>
          <div style={styles.summaryRow}>
            <span>Total Marks:</span>
            <strong>{totalMarks} / 300</strong>
          </div>
          <div style={styles.summaryRow}>
            <span>Percentage:</span>
            <strong>{percentage.toFixed(2)}%</strong>
          </div>
        </div>

        {/* Dynamic Status Box */}
        <div style={{
          ...styles.statusBox, 
          backgroundColor: statusBackgroundColor, 
          color: statusTextColor,
          borderColor: statusTextColor 
        }}>
          Result: {overallResult}
        </div>

      </div>
    </div>
  );
}

// 4. Standard Inline CSS Objects
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    fontFamily: 'sans-serif',
    padding: '20px'
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    width: '100%',
    maxWidth: '400px',
    boxSizing: 'border-box'
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px'
  },
  title: {
    margin: '0 0 5px 0',
    color: '#1f2937',
    fontSize: '24px'
  },
  subtitle: {
    margin: 0,
    color: '#6b7280',
    fontSize: '14px'
  },
  divider: {
    border: '0',
    borderTop: '1px solid #e5e7eb',
    marginTop: '15px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  inputBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  label: {
    fontSize: '13px',
    fontWeight: 'bold',
    color: '#4b5563'
  },
  input: {
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    fontSize: '16px',
    outline: 'none'
  },
  summarySection: {
    marginTop: '20px',
    paddingTop: '15px',
    borderTop: '1px solid #e5e7eb',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: '15px',
    color: '#374151'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  statusBox: {
    marginTop: '25px',
    padding: '15px',
    borderRadius: '8px',
    textAlign: 'center',
    fontSize: '20px',
    fontWeight: 'bold',
    borderWidth: '1px',
    borderStyle: 'solid'
  }
};

export default Marksheet;