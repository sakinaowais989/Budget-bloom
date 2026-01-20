// App.js
import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from './supabase';
import './App.css';

function App() {
  // Initial state
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    type: 'income',
    category: ''
  });

  const [categories, setCategories] = useState([
    'Food', 'Rent', 'Transport', 'Utilities', 'Entertainment', 'Healthcare', 'Salary', 'Other Income'
  ]);

  // Fetch transactions from Supabase
  useEffect(() => {
    fetchTransactions();
  }, []);

  // Fetch categories from Supabase
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error.message);
      alert('Error loading transactions. Please check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('name');

      if (error) throw error;
      
      if (data && data.length > 0) {
        const categoryNames = data.map(cat => cat.name);
        setCategories(categoryNames);
      }
    } catch (error) {
      console.error('Error fetching categories:', error.message);
    }
  };

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalBalance = totalIncome - totalExpenses;
  const savingsPercentage = totalIncome > 0 ? Math.round((totalBalance / totalIncome) * 100) : 0;

  // Prepare data for graph
  const graphData = useMemo(() => {
    return transactions
      .filter(t => t.type === 'expense')
      .map(t => ({ ...t }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [transactions]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTransaction({
      ...newTransaction,
      [name]: value
    });
  };

  // Add new transaction to Supabase
  const handleAddTransaction = async () => {
    if (!newTransaction.description || !newTransaction.amount) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const transactionToAdd = {
        description: newTransaction.description,
        amount: Number(newTransaction.amount),
        type: newTransaction.type,
        category: newTransaction.category || (newTransaction.type === 'income' ? 'Salary' : 'Food'),
        created_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('transactions')
        .insert([transactionToAdd])
        .select();

      if (error) throw error;

      // Add to local state
      setTransactions([data[0], ...transactions]);
      
      // Reset form
      setNewTransaction({
        description: '',
        amount: '',
        type: 'income',
        category: ''
      });

      alert('Transaction added successfully!');
    } catch (error) {
      console.error('Error adding transaction:', error.message);
      alert('Error adding transaction. Please check console for details.');
    }
  };

  // Delete transaction from Supabase
  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id);

      if (error) throw error;

      // Remove from local state
      setTransactions(transactions.filter(t => t.id !== id));
      alert('Transaction deleted successfully!');
    } catch (error) {
      console.error('Error deleting transaction:', error.message);
      alert('Error deleting transaction. Please check console for details.');
    }
  };

  // Handle cancel
  const handleCancel = () => {
    setNewTransaction({
      description: '',
      amount: '',
      type: 'income',
      category: ''
    });
  };

  const maxAmount = graphData.length > 0 ? Math.max(...graphData.map(item => item.amount)) : 1;

  return (
    <div className="app">
      <div className="dashboard">
        {/* Header with leaf and budget bloom together */}
        <div className="header-main">
          <div className="header-with-leaf">
            <span className="leaf-icon">🌿</span>
            <h1>BUDGET BLOOM</h1>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card total-balance">
            <h3>TOTAL BALANCE</h3>
            <h2 style={{color: '#4CAF50'}}>${totalBalance.toFixed(2)}</h2>
          </div>
          
          <div className="card income">
            <h3>INCOME</h3>
            <h2 style={{color: '#4CAF50'}}>${totalIncome.toFixed(2)}</h2>
          </div>
          
          <div className="card expenses">
            <h3>EXPENSES</h3>
            <h2 style={{color: '#FF5722'}}>${totalExpenses.toFixed(2)}</h2>
          </div>
        </div>

        <div className="main-content">
          <div className="left-panel">
            {/* Add New Section */}
            <div className="add-new-section">
              <h3 style={{color: '#212121'}}>ADD NEW</h3>
              <div className="form-group">
                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  value={newTransaction.description}
                  onChange={handleInputChange}
                  placeholder="Enter description"
                />
              </div>
              
              <div className="form-group">
                <label>Amount ($)</label>
                <input
                  type="number"
                  name="amount"
                  value={newTransaction.amount}
                  onChange={handleInputChange}
                  placeholder="Enter amount"
                />
              </div>
              
              <div className="form-group">
                <label>Type</label>
                <div className="type-select-box">
                  <select
                    name="type"
                    value={newTransaction.type}
                    onChange={handleInputChange}
                    className="type-select"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={newTransaction.category}
                  onChange={handleInputChange}
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-actions">
                <button className="btn save" style={{backgroundColor: '#2196F3'}} onClick={handleAddTransaction}>SAVE</button>
                <button className="btn cancel" style={{backgroundColor: '#616161', color: 'white'}} onClick={handleCancel}>CANCEL</button>
              </div>
            </div>
          </div>

          <div className="right-panel">
            {/* Monthly Summary - Same size as Add New box */}
            <div className="monthly-summary-same-size">
              <h3 style={{color: '#212121'}}>MONTHLY SUMMARY</h3>
              <div className="summary-graph-container">
                {/* Square graph with lines */}
                <div className="square-graph-box">
                  <div className="graph-grid">
                    {/* Horizontal lines */}
                    <div className="grid-line horizontal"></div>
                    <div className="grid-line horizontal" style={{top: '25%'}}></div>
                    <div className="grid-line horizontal" style={{top: '50%'}}></div>
                    <div className="grid-line horizontal" style={{top: '75%'}}></div>
                    
                    {/* Vertical lines */}
                    <div className="grid-line vertical" style={{left: '20%'}}></div>
                    <div className="grid-line vertical" style={{left: '40%'}}></div>
                    <div className="grid-line vertical" style={{left: '60%'}}></div>
                    <div className="grid-line vertical" style={{left: '80%'}}></div>
                    
                    {/* Bars */}
                    {graphData.map((item, index) => {
                      const height = (item.amount / maxAmount) * 80;
                      const barCount = graphData.length;
                      const barWidth = Math.max(15, 80 / barCount - 5);
                      const leftPosition = index * (100 / barCount) + (100 / barCount - barWidth) / 2;
                      
                      return (
                        <div 
                          key={item.id || index} 
                          className="graph-bar-square"
                          style={{
                            height: `${height}%`,
                            width: `${barWidth}%`,
                            left: `${leftPosition}%`,
                            bottom: '10%',
                            backgroundColor: `rgba(255, 87, 34, ${0.6 + (height/400)})`,
                          }}
                          title={`${item.description}: $${item.amount}`}
                        >
                          <div className="bar-value-square">${item.amount}</div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* X-axis labels */}
                  <div className="x-axis-square">
                    {graphData.map((item, index) => {
                      const barCount = graphData.length;
                      const labelWidth = 100 / barCount;
                      
                      return (
                        <div 
                          key={item.id || index} 
                          className="x-label-square"
                          style={{
                            width: `${labelWidth}%`,
                            left: `${index * labelWidth}%`
                          }}
                        >
                          {item.description.length > 6 ? 
                            item.description.substring(0, 6) : 
                            item.description}
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                {/* Small info section at top */}
                <div className="graph-info-top">
                  <div className="info-item">
                    <span className="info-label">Total Income:</span>
                    <span className="info-value" style={{color: '#4CAF50'}}>${totalIncome.toFixed(2)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Total Expenses:</span>
                    <span className="info-value" style={{color: '#FF5722'}}>${totalExpenses.toFixed(2)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Savings:</span>
                    <span className="info-value" style={{color: '#4CAF50'}}>{savingsPercentage}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Table - Black heading, no green background */}
        <div className="transactions-section-black">
          <h3 style={{color: '#212121'}}>TRANSACTIONS</h3>
          {loading ? (
            <div className="loading-message">
              <p>Loading transactions...</p>
            </div>
          ) : (
            <div className="transactions-table">
              <table>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{textAlign: 'center', padding: '40px'}}>
                        No transactions yet. Add your first transaction!
                      </td>
                    </tr>
                  ) : (
                    transactions.map(transaction => (
                      <tr key={transaction.id}>
                        <td>{transaction.description}</td>
                        <td>
                          <span className="category-badge">
                            {transaction.category}
                          </span>
                        </td>
                        <td>
                          <span className={`type-badge ${transaction.type}`}>
                            {transaction.type}
                          </span>
                        </td>
                        <td className={transaction.type === 'income' ? 'income-amount' : 'expense-amount'}>
                          ${Number(transaction.amount).toFixed(2)}
                        </td>
                        <td>
                          {new Date(transaction.created_at).toLocaleDateString()}
                        </td>
                        <td>
                          <button 
                            className="delete-btn"
                            onClick={() => handleDeleteTransaction(transaction.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>Simple React Budget Planner • Data securely stored with Supabase</p>
      </footer>
    </div>
  );
}

export default App;