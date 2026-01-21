import React from 'react';

const TransactionList = ({ transactions, loading }) => {
  if (loading) {
    return (
      <div style={styles.container}>
        <h3 style={styles.title}>TRANSACTIONS</h3>
        <div style={styles.loading}>Loading transactions...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>TRANSACTIONS</h3>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Type</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} style={styles.tableRow}>
                <td style={styles.td}>{transaction.description}</td>
                <td style={styles.td}>
                  <span style={styles.categoryBadge}>{transaction.category}</span>
                </td>
                <td style={{...styles.td, ...styles.amountCell}}>
                  <span style={{
                    color: transaction.type === 'income' ? '#4CAF50' : '#FF5722',
                    fontWeight: '600'
                  }}>
                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </span>
                </td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.typeBadge,
                    backgroundColor: transaction.type === 'income' ? '#E8F5E9' : '#FFEBEE',
                    color: transaction.type === 'income' ? '#4CAF50' : '#FF5722'
                  }}>
                    {transaction.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {transactions.length === 0 && (
          <div style={styles.emptyState}>
            No transactions yet. Add your first transaction!
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  title: {
    color: '#212121',
    margin: '0 0 20px 0',
    fontSize: '18px',
    fontWeight: '600',
  },
  tableContainer: {
    flex: 1,
    overflowY: 'auto',
    maxHeight: '500px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeader: {
    backgroundColor: '#F5F5F5',
    position: 'sticky',
    top: 0,
  },
  th: {
    padding: '12px 15px',
    textAlign: 'left',
    color: '#666',
    fontSize: '12px',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    borderBottom: '2px solid #e0e0e0',
  },
  tableRow: {
    borderBottom: '1px solid #f0f0f0',
    '&:hover': {
      backgroundColor: '#fafafa',
    },
  },
  td: {
    padding: '15px',
    color: '#212121',
    fontSize: '14px',
  },
  amountCell: {
    fontWeight: '600',
    fontSize: '16px',
  },
  categoryBadge: {
    backgroundColor: '#E3F2FD',
    color: '#2196F3',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
  },
  typeBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    display: 'inline-block',
  },
  loading: {
    textAlign: 'center',
    padding: '40px',
    color: '#666',
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
    color: '#999',
    fontSize: '16px',
  },
};

export default TransactionList;