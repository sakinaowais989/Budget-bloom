import React, { useState, useEffect } from 'react';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import MonthlySummary from './MonthlySummary';
import { supabase } from '../services/supabase';

const Dashboard = ({ user, onLogout }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
    const subscription = supabase
      .channel('transactions')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'transactions' },
        () => fetchTransactions()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, [user]);

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;
  const savingsPercentage = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.logo}>💰 Budget Bloom</h1>
          <p style={styles.userEmail}>Welcome, {user.email}</p>
        </div>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </header>

      <div style={styles.statsGrid}>
        <div style={{...styles.statCard, backgroundColor: '#E8F5E9'}}>
          <h3 style={styles.statLabel}>TOTAL BALANCE</h3>
          <p style={{...styles.statValue, color: '#4CAF50'}}>${balance.toFixed(2)}</p>
        </div>
        
        <div style={{...styles.statCard, backgroundColor: '#FFF3E0'}}>
          <h3 style={styles.statLabel}>INCOME</h3>
          <p style={{...styles.statValue, color: '#4CAF50'}}>${totalIncome.toFixed(2)}</p>
        </div>
        
        <div style={{...styles.statCard, backgroundColor: '#FFEBEE'}}>
          <h3 style={styles.statLabel}>EXPENSES</h3>
          <p style={{...styles.statValue, color: '#FF5722'}}>${totalExpenses.toFixed(2)}</p>
        </div>
        
        <div style={{...styles.statCard, backgroundColor: '#E3F2FD'}}>
          <h3 style={styles.statLabel}>SAVINGS</h3>
          <p style={{...styles.statValue, color: '#2196F3'}}>{savingsPercentage}%</p>
        </div>
      </div>

      <div style={styles.mainContent}>
        <div style={styles.leftColumn}>
          <TransactionForm userId={user.id} onTransactionAdded={fetchTransactions} />
          <MonthlySummary 
            income={totalIncome} 
            expenses={totalExpenses} 
            savingsPercentage={savingsPercentage} 
          />
        </div>
        
        <div style={styles.rightColumn}>
          <TransactionList 
            transactions={transactions} 
            onDelete={fetchTransactions}
            onEdit={fetchTransactions}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#F5F5F5',
    minHeight: '100vh',
    padding: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '15px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
  },
  logo: {
    color: '#4CAF50',
    margin: '0',
    fontSize: '28px',
    fontWeight: '700',
  },
  userEmail: {
    color: '#666',
    margin: '5px 0 0 0',
    fontSize: '14px',
  },
  logoutButton: {
    backgroundColor: '#FF5722',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background-color 0.3s',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '30px',
  },
  statCard: {
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
  statLabel: {
    margin: '0 0 10px 0',
    fontSize: '12px',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  statValue: {
    margin: '0',
    fontSize: '28px',
    fontWeight: '700',
  },
  mainContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
  },
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  rightColumn: {
    backgroundColor: 'white',
    borderRadius: '15px',
    padding: '25px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
  },
};

export default Dashboard;







