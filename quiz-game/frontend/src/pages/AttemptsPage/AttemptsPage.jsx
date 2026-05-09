import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUserAttempts } from '../../lib/api';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import styles from './AttemptsPage.module.css';

function AttemptsPage() {
  const [categories, setCategories] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedAttempt, setSelectedAttempt] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all attempts on component mount
  useEffect(() => {
    fetchAllAttempts();
  }, []);

  const fetchAllAttempts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getUserAttempts();
      if (data && Array.isArray(data)) {
        setCategories(data);
        // Initialize with first category if available
        if (data.length > 0) {
          setSelectedCategory(data[0].category._id);
          const initialAttempts = data[0].attempts || [];
          setAttempts(initialAttempts);
          setSelectedAttempt(initialAttempts[0] || null);
        }
      }
    } catch (err) {
      setError('Failed to load attempts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(categoryId);
    const categoryData = categories.find(c => c.category._id === categoryId);
    if (categoryData) {
      const nextAttempts = categoryData.attempts || [];
      setAttempts(nextAttempts);
      setSelectedAttempt(nextAttempts[0] || null);
    }
  };

  const handleAttemptClick = (attempt) => {
    setSelectedAttempt(attempt);
  };

  return (
    <main className="app-layout">
      <Navbar />
      
      <div className={styles.container}>
        <section className={styles.header}>
          <Link to="/user" className={styles.backButton}>
            Back to User Page
          </Link>
          <div className={styles.headerText}>
            <h1>Your Quiz History</h1>
            <p>Review your past quiz attempts and see your answers</p>
          </div>
        </section>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.content}>
          {/* Left Panel: Categories */}
          <div className={styles.leftPanel}>
            <h2>Categories</h2>
            {loading ? (
              <div className={styles.loading}>Loading...</div>
            ) : categories.length === 0 ? (
              <p className={styles.noData}>No attempts yet</p>
            ) : (
              <div className={styles.categoryList}>
                {categories.map((cat) => (
                  <button
                    key={cat.category._id}
                    className={`${styles.categoryItem} ${
                      selectedCategory === cat.category._id ? styles.active : ''
                    }`}
                    onClick={() => handleCategoryClick(cat.category._id)}
                  >
                    <span className={styles.categoryName}>
                      {cat.category.categoryName}
                    </span>
                    <span className={styles.attemptCount}>
                      {cat.attempts.length}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Middle Panel: Attempt Details */}
          <div className={styles.middlePanel}>
            {selectedAttempt ? (
              <div className={styles.detailsContainer}>
                <h2>Quiz Results</h2>
                
                <div className={styles.scoreSection}>
                  <h3>Your Score</h3>
                  <div className={styles.scoreCard}>
                    <div className={styles.scoreNumber}>
                      {selectedAttempt.answers.filter(a => a.isCorrect).length}
                    </div>
                    <div className={styles.scoreOutOf}>
                      out of {selectedAttempt.totalQuestions}
                    </div>
                  </div>
                </div>

                {/* Questions Review */}
                <div className={styles.questionsSection}>
                  <h3>Questions Review</h3>
                  {selectedAttempt.answers.map((answer, idx) => {
                    const question = answer.question;
                    
                    return (
                      <div
                        key={idx}
                        className={`${styles.questionReview} ${
                          answer.isCorrect ? styles.correct : styles.incorrect
                        }`}
                      >
                        <div className={styles.questionHeader}>
                          <span className={styles.questionNum}>Q{idx + 1}</span>
                          <span className={styles.resultIcon}>
                            {answer.isCorrect ? '✓' : '✗'}
                          </span>
                        </div>
                        
                        <h4 className={styles.questionText}>
                          {question.questionText}
                        </h4>

                        <div className={styles.answerOptions}>
                          {question.answerOptions.map((option, optIdx) => {
                            const isUserChoice = optIdx === answer.selectedOptionIndex;
                            const isCorrectOption = option === question.correctAnswer;
                            
                            let optionClass = '';
                            if (isCorrectOption) {
                              optionClass = styles.correctOption;
                            } else if (isUserChoice && !isCorrectOption) {
                              optionClass = styles.wrongOption;
                            }

                            return (
                              <div
                                key={optIdx}
                                className={`${styles.answerOption} ${optionClass}`}
                              >
                                <span className={styles.optionLabel}>
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span className={styles.optionText}>{option}</span>
                                {isUserChoice && isCorrectOption && (
                                  <span className={styles.badge}>Your Answer ✓</span>
                                )}
                                {isUserChoice && !isCorrectOption && (
                                  <span className={styles.badge}>Your Answer ✗</span>
                                )}
                                {isCorrectOption && !isUserChoice && (
                                  <span className={styles.badge}>Correct</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className={styles.attemptMeta}>
                  <p>Attempted on: {new Date(selectedAttempt.createdAt).toLocaleString()}</p>
                </div>
              </div>
            ) : (
              <div className={styles.emptyState}>
                <p>Select an attempt to view details</p>
              </div>
            )}
          </div>

          {/* Right Panel: Attempts List */}
          <div className={styles.rightPanel}>
            <h2>Attempts</h2>
            {attempts.length === 0 ? (
              <p className={styles.noData}>
                {selectedCategory ? 'No attempts in this category' : 'Select a category'}
              </p>
            ) : (
              <div className={styles.attemptsList}>
                {attempts.map((attempt, index) => {
                  const correctCount = attempt.answers.filter(a => a.isCorrect).length;
                  const accuracy = Math.round((correctCount / attempt.totalQuestions) * 100);
                  
                  return (
                    <button
                      key={attempt._id}
                      className={`${styles.attemptItem} ${
                        selectedAttempt?._id === attempt._id ? styles.active : ''
                      }`}
                      onClick={() => handleAttemptClick(attempt)}
                    >
                      <div className={styles.attemptHeader}>
                        <span className={styles.attemptNumber}>
                          Quiz Attempt {index + 1}
                        </span>
                        <span className={styles.scoreDisplay}>
                          {correctCount}/{attempt.totalQuestions}
                        </span>
                      </div>
                      <p className={styles.attemptAccuracy}>
                        {accuracy}% Correct
                      </p>
                      <span className={styles.attemptDate}>
                        {new Date(attempt.createdAt).toLocaleDateString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}


export default AttemptsPage;
