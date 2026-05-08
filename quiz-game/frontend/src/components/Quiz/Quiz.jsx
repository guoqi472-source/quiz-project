import { useEffect, useState } from 'react';
import styles from './Quiz.module.css';
import {
  getAllCategories,
  getQuizQuestions,
  submitQuizAttempt,
} from '../../lib/api';

export default function Quiz() {
  const [categories, setCategories] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [categoryError, setCategoryError] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [quizMeta, setQuizMeta] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [answerLocked, setAnswerLocked] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [notice, setNotice] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    const loadCategories = async () => {
      setCategoryLoading(true);
      setCategoryError('');
      try {
        const data = await getAllCategories();
        setCategories(data);
      } catch (error) {
        setCategoryError(error.message || 'Failed to load categories');
      } finally {
        setCategoryLoading(false);
      }
    };

    loadCategories();
  }, []);

  const resetQuizState = ({ clearCategory = false } = {}) => {
    setQuizMeta(null);
    setQuestions([]);
    setQuizLoading(false);
    setQuizError('');
    setCurrentIndex(0);
    setSelectedOptionIndex(null);
    setAnswerLocked(false);
    setAnswers([]);
    setNotice('');
    setSubmitLoading(false);
    setSubmitError('');
    setResult(null);
    if (clearCategory) {
      setSelectedCategoryId('');
    }
  };

  const handleStartQuiz = async () => {
    if (!selectedCategoryId) {
      setQuizError('Please choose a category to begin.');
      return;
    }

    setQuizLoading(true);
    setQuizError('');
    setSubmitError('');
    setResult(null);
    setAnswers([]);
    setCurrentIndex(0);
    setSelectedOptionIndex(null);
    setAnswerLocked(false);
    setNotice('');

    try {
      const data = await getQuizQuestions(selectedCategoryId);
      setQuizMeta(data.category);
      setQuestions(data.questions || []);
    } catch (error) {
      setQuizError(error.message || 'Failed to load quiz questions');
    } finally {
      setQuizLoading(false);
    }
  };

  const currentQuestion = questions[currentIndex];
  const inQuiz = questions.length > 0 && !result;

  const handleOptionSelect = (index) => {
    if (answerLocked) return;
    setSelectedOptionIndex(index);
    setNotice('');
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null) {
      setNotice('Select an option to continue.');
      return;
    }

    if (!currentQuestion) return;

    setAnswerLocked(true);
    setNotice('Answer submitted.');
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = {
        questionId: currentQuestion._id,
        selectedOptionIndex,
      };
      return next;
    });
  };

  const handleNextQuestion = () => {
    if (!answerLocked) {
      setNotice('Submit your answer before moving on.');
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOptionIndex(null);
    setAnswerLocked(false);
    setNotice('');
  };

  const handleFinishQuiz = async () => {
    if (!currentQuestion) return;

    if (!answerLocked) {
      setNotice('Submit your answer before finishing.');
      return;
    }

    const answersToSubmit = [...answers];
    if (!answersToSubmit[currentIndex] && selectedOptionIndex !== null) {
      answersToSubmit[currentIndex] = {
        questionId: currentQuestion._id,
        selectedOptionIndex,
      };
    }

    const compactAnswers = answersToSubmit.filter(Boolean);
    if (compactAnswers.length !== questions.length) {
      setSubmitError('Please answer all questions before finishing.');
      return;
    }

    setSubmitLoading(true);
    setSubmitError('');
    setNotice('');

    try {
      const submission = await submitQuizAttempt({
        categoryId: selectedCategoryId,
        answers: compactAnswers,
      });
      setResult(submission);
    } catch (error) {
      setSubmitError(error.message || 'Failed to submit quiz');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerText}>
          <p className={styles.eyebrow}>Quiz session</p>
          <h2 className={styles.title}>Take a quiz</h2>
        </div>
        {quizMeta && inQuiz && (
          <div className={styles.metaCard}>
            <span className={styles.metaLabel}>Category</span>
            <strong>{quizMeta.categoryName}</strong>
            <span className={styles.metaValue}>
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>
        )}
      </header>

      {categoryLoading && (
        <div className={styles.alert}>Loading categories...</div>
      )}

      {categoryError && (
        <div className={`${styles.alert} ${styles.alertError}`}>
          <p>{categoryError}</p>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => {
              setCategoryError('');
              setCategoryLoading(true);
              getAllCategories()
                .then((data) => setCategories(data))
                .catch((error) =>
                  setCategoryError(
                    error.message || 'Failed to load categories'
                  )
                )
                .finally(() => setCategoryLoading(false));
            }}
          >
            Retry
          </button>
        </div>
      )}

      {!categoryLoading && !categoryError && result && (
        <div className={styles.resultCard}>
          <div>
            <p className={styles.eyebrow}>Final score</p>
            <h3 className={styles.resultTitle}>You finished the quiz</h3>
          </div>
          <div className={styles.scoreValue}>{result.score}</div>
          <p className={styles.scoreMeta}>
            out of {result.totalQuestions} questions
          </p>
          {quizMeta && (
            <p className={styles.scoreMeta}>
              Category: {quizMeta.categoryName}
            </p>
          )}
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => resetQuizState({ clearCategory: false })}
            >
              Play again
            </button>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => resetQuizState({ clearCategory: true })}
            >
              Choose category
            </button>
          </div>
        </div>
      )}

      {!categoryLoading && !categoryError && !result && !inQuiz && (
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h3>Select a category</h3>
            <p>
              Each quiz includes 10 random questions from your chosen category.
            </p>
          </div>

          {categories.length === 0 ? (
            <p className={styles.helper}>No categories available yet.</p>
          ) : (
            <div className={styles.categoryGrid}>
              {categories.map((category) => (
                <button
                  key={category._id}
                  type="button"
                  className={`${styles.categoryButton} ${
                    selectedCategoryId === category._id
                      ? styles.categoryButtonActive
                      : ''
                  }`}
                  onClick={() => setSelectedCategoryId(category._id)}
                  aria-pressed={selectedCategoryId === category._id}
                >
                  <span>{category.categoryName}</span>
                </button>
              ))}
            </div>
          )}

          {quizError && (
            <div className={`${styles.alert} ${styles.alertError}`}>
              {/* Original: showed the raw backend error verbatim:
                    {quizError}
                  Preserved as a comment for reference. The new behaviour
                  surfaces a generic "Currently Unavailable" message when
                  the backend rejects a category for having too few
                  active questions, so the player is not shown internal
                  capacity reasons. Other errors continue to pass through
                  unchanged. The matcher looks for "active questions"
                  rather than a specific phrase like "not enough" or
                  "need at least 10" so it survives small wording changes
                  on the backend side. */}
              {quizError.toLowerCase().includes('active questions')
                ? 'Currently Unavailable'
                : quizError}
            </div>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primaryButton}
              onClick={handleStartQuiz}
              disabled={!selectedCategoryId || quizLoading}
            >
              {quizLoading ? 'Loading quiz...' : 'Start quiz'}
            </button>
          </div>
        </div>
      )}

      {!categoryLoading && !categoryError && inQuiz && currentQuestion && (
        <div className={styles.quizCard}>
          <div className={styles.questionHeader}>
            <div>
              <p className={styles.questionCount}>
                Question {currentIndex + 1} of {questions.length}
              </p>
              <h3 className={styles.questionText}>
                {currentQuestion.questionText}
              </h3>
            </div>
            <div className={styles.progressCard}>
              <span className={styles.metaLabel}>Answered</span>
              <strong>
                {answers.filter(Boolean).length}/{questions.length}
              </strong>
            </div>
          </div>

          <div className={styles.options}>
            {currentQuestion.answerOptions.map((option, index) => {
              const isSelected = selectedOptionIndex === index;
              return (
                <button
                  key={`${currentQuestion._id}-${index}`}
                  type="button"
                  className={`${styles.optionButton} ${
                    isSelected ? styles.optionSelected : ''
                  } ${answerLocked ? styles.optionLocked : ''}`}
                  onClick={() => handleOptionSelect(index)}
                  disabled={answerLocked}
                >
                  <span className={styles.optionBadge}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className={styles.optionText}>{option}</span>
                </button>
              );
            })}
          </div>

          {notice && <div className={styles.alert}>{notice}</div>}
          {submitError && (
            <div className={`${styles.alert} ${styles.alertError}`}>
              {submitError}
            </div>
          )}

          <div className={styles.actions}>
            {!answerLocked ? (
              <button
                type="button"
                className={styles.primaryButton}
                onClick={handleSubmitAnswer}
                disabled={selectedOptionIndex === null}
              >
                Submit answer
              </button>
            ) : currentIndex < questions.length - 1 ? (
              <button
                type="button"
                className={styles.primaryButton}
                onClick={handleNextQuestion}
              >
                Next question
              </button>
            ) : (
              <button
                type="button"
                className={styles.primaryButton}
                onClick={handleFinishQuiz}
                disabled={submitLoading}
              >
                {submitLoading ? 'Submitting...' : 'Finish quiz'}
              </button>
            )}
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => resetQuizState({ clearCategory: true })}
              disabled={quizLoading || submitLoading}
            >
              Change category
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
