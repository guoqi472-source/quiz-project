import styles from "./AdminQuestions.module.css"
import { useEffect, useState } from "react";
import { getAdminQuestions } from "../../../lib/api";

function AdminQuestions() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect( () => {
    async function fetchQuestionsInfo() {
      try {
        setLoading(true);

        const questions = await getAdminQuestions();
        
        setData(questions);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestionsInfo();
  }, []);

  const questions = data ?? [];
  
  
  if (loading) {
    return <section className={styles.container}>Loading questions...</section>;
  }
  if (error) {
    return <section className={styles.container}>{error}</section>;
  }

  return (
    <section className={styles.container}>
      {questions.map((question) => (
        <div key={question._id} className={styles.card}>
          <div className={styles.cardTop}>
            <span>{question.questionText}</span>
            <span>{question.category?.categoryName}</span>
          </div>
          <div className={styles.cardMain}>
            {question.answerOptions.map((opt, i) => (
              <div key={i}>
                {String.fromCharCode(65 + i)}. {opt}
              </div>
            ))}
          </div>
          <div className={styles.cardBottom}>
            <div className={styles.actions}>
              <button>Edit</button>
              <button>Delete</button>
            </div>

            <label className={styles.switch}>
              <input type="checkbox" defaultChecked={question.isActive} />
              <span></span>
            </label>
          </div>
        </div>
      ))}
    </section>
  )
}

export default AdminQuestions
