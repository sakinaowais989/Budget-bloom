import React from 'react';

const MonthlySummary = ({ income, expenses, savingsPercentage }) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>MONTHLY SUMMARY</h3>
      
      <div style={styles.savingsSection}>
        <div style={styles.savingsHeader}>
          <span style={styles.savingsLabel}>SAVINGS:</span>
          <span style={styles.savingsPercentage}>{savingsPercentage}%</span>
        </div>
        <div style={styles.progressBar}>
          <div 
            style={{
              ...styles.progressFill,
              width: `${Math.min(savingsPercentage, 100)}%`,
              backgroundColor: savingsPercentage >= 0 ? '#4CAF50' : '#FF5722'
            }}
          />
        </div>
      </div>

      <div style={styles.breakdownSection}>
        <h4 style={styles.breakdownTitle}>Budget Breakdown</h4>
        <div style={styles.breakdownGrid}>
          <div style={styles.breakdownItem}>
            <div style={styles.breakdownLabel}>Total Income</div>
            <div style={{...styles.breakdownValue, color: '#4CAF50'}}>${income.toFixed(2)}</div>
          </div>
          <div style={styles.breakdownItem}>
            <div style={styles.breakdownLabel}>Total Expenses</div>
            <div style={{...styles.breakdownValue, color: '#FF5722'}}>${expenses.toFixed(2)}</div>
          </div>
          <div style={styles.breakdownItem}>
            <div style={styles.breakdownLabel}>Remaining</div>
            <div style={{
              ...styles.breakdownValue,
              color: (income - expenses) >= 0 ? '#4CAF50' : '#FF5722'
            }}>
              ${(income - expenses).toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '15px',
    padding: '25px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
  },
  title: {
    color: '#212121',
    margin: '0 0 20px 0',
    fontSize: '18px',
    fontWeight: '600',
  },
  savingsSection: {
    marginBottom: '30px',
  },
  savingsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  savingsLabel: {
    color: '#666',
    fontSize: '14px',
    fontWeight: '600',
  },
  savingsPercentage: {
    color: '#4CAF50',
    fontSize: '20px',
    fontWeight: '700',
  },
  progressBar: {
    height: '10px',
    backgroundColor: '#F0F0F0',
    borderRadius: '5px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: '5px',
    transition: 'width 0.3s ease',
  },
  breakdownSection: {},
  breakdownTitle: {
    color: '#212121',
    margin: '0 0 15px 0',
    fontSize: '16px',
    fontWeight: '600',
  },
  breakdownGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '15px',
  },
  breakdownItem: {
    backgroundColor: '#F5F5F5',
    padding: '15px',
    borderRadius: '8px',
    textAlign: 'center',
  },
  breakdownLabel: {
    color: '#666',
    fontSize: '12px',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  breakdownValue: {
    fontSize: '18px',
    fontWeight: '700',
  },
};

export default MonthlySummary;