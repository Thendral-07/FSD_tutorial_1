import React, { useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import './index.css';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleAddFeedback = (newFeedback) => {
    // Add new feedback to the beginning of the list
    setFeedbacks(prevFeedbacks => [newFeedback, ...prevFeedbacks]);
  };

  return (
    <div className="container">
      <header>
        <h1>Student Feedback Portal</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '-0.5rem' }}>
          Your voice helps us improve the learning experience.
        </p>
      </header>

      <main className="container">
        <FeedbackForm onAddFeedback={handleAddFeedback} />
        <FeedbackList feedbacks={feedbacks} />
      </main>

      <footer style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        &copy; {new Date().getFullYear()} Student Feedback Application. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
