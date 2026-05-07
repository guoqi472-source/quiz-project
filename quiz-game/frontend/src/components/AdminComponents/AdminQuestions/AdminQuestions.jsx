import styles from "./AdminQuestions.module.css"
import { useEffect, useState } from "react";
import { getAdminQuestions, deleteQuestion } from "../../../lib/api";
import { displayToast } from "../../Toast/displayToast.jsx";
import Modal from "../../Modal/Modal.jsx";
import AdminForms from "../AdminForms/AdminForms.jsx";


function AdminQuestions() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      await deleteQuestion(id);

      setData((prev) => prev.filter((question) => question._id !== id));

      displayToast("success", "Question successfully deleted.")

    } catch (error) {
      displayToast("error", error.message);
    }
  };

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

      <div className={styles.header}>
        <h1>Questions</h1>

        <button onClick={() => 
        {
          setModalType("create");
          setSelectedQuestion(null);
          setIsModalOpen(true)
        }}
        >
          + Add Question
        </button>
      </div>

      <hr />

      <div className={styles.questionList}>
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
                <button onClick={() => 
                  {
                    setModalType("edit");
                    setSelectedQuestion(question);
                    setIsModalOpen(true);
                  }}
                >
                    Edit
                </button>
                <button onClick={() => handleDelete(question._id)}>Delete</button>
              </div>

              <label className={styles.switch}>
                <input type="checkbox" defaultChecked={question.isActive} />
                <span></span>
              </label>
            </div>

          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setModalType(null);
          setSelectedQuestion(null);
        }}
      >
       
        <AdminForms mode={modalType} data={selectedQuestion}/>
       
      </Modal>
    </section>
  )
}

export default AdminQuestions
