import React, { useState } from 'react';
import { supabase } from '../services/supabase';

const TransactionForm = ({ userId, onTransactionAdded }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');
  const [category, setCategory] = useState('Salary');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('transactions')
        .insert([
          {
            description,
            amount: parseFloat(amount),
            type,
            category,
            user_id: userId,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      setDescription('');
      setAmount('');
      setCategory(type === 'income' ? 'Salary' : 'Food');
      
      onTransactionAdded();
    } catch (error) {
      console.error('Error adding transaction:', error);
      alert('Error adding transaction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>ADD NEW TRANSACTION</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            style={styles.input}
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Amount ($)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            style={styles.input}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Type</label>
          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                value="income"
                checked={type === 'income'}
                onChange={(e) => {
                  setType(e.target.value);
                  setCategory('Salary');
                }}
                style={styles.radio}
              />
              <span style={{...styles.radioText, color: '#4CAF50'}}>Income</span>
            </label>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                value="expense"
                checked={type === 'expense'}
                onChange={(e) => {
                  setType(e.target.value);
                  setCategory('Food');
                }}
                style={styles.radio}
              />
              <span style={{...styles.radioText, color: '#FF5722'}}>Expense</span>
            </label>
          </div>
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.select}
          >
            {type === 'income' 
              ? ['Salary', 'Freelance', 'Investment', 'Bonus', 'Other'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))
              : ['Food', 'Rent', 'Transport', 'Entertainment', 'Shopping', 'Other'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))
            }
          </select>
        </div>

        <div style={styles.buttonGroup}>
          <button
            type="submit"
            style={styles.saveButton}
            disabled={loading}
          >
            {loading ? 'Adding...' : 'SAVE'}
          </button>
          <button
            type="button"
            onClick={() => {
              setDescription('');
              setAmount('');
              setCategory(type === 'income' ? 'Salary' : 'Food');
            }}
            style={styles.cancelButton}
          >
            CANCEL
          </button>
        </div>
      </form>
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
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    color: '#212121',
    fontSize: '14px',
    fontWeight: '600',
  },
  input: {
    padding: '12px 15px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  radioGroup: {
    display: 'flex',
    gap: '20px',
    marginTop: '5px',
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  radio: {
    margin: '0',
  },
  radioText: {
    fontWeight: '600',
  },
  select: {
    padding: '12px 15px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    marginTop: '10px',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '12px 25px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    flex: 1,
    transition: 'background-color 0.3s',
  },
  cancelButton: {
    backgroundColor: '#FF5722',
    color: 'white',
    border: 'none',
    padding: '12px 25px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    flex: 1,
    transition: 'background-color 0.3s',
  },
};

export default TransactionForm;