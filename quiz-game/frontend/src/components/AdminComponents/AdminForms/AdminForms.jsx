import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { questionSchema } from "../../../lib/questionSchema";
import { createQuestion, getAllCategories, updateQuestion } from "../../../lib/api";
import styles from "./AdminForms.module.css"
import Radio from "../../ToggleInput/RadioReactForm";
import { displayToast } from "../../Toast/displayToast.jsx";

function CategoryField({ register, categories, error }) {
  return (
    <label className={styles.field}>
      Category
      <select {...register("category")}>
        <option value="">Select category</option>

        {categories.map((category) => (
          <option key={category._id} value={category._id}>
            {category.categoryName}
          </option>
        ))}
      </select>
      {error.category && <p className={styles.error}>{error.category.message}</p>}
    </label>
  )
}

function QuestionTextField({ register, error}) {
  return(
    <label className={styles.field}>
      Question
      <textarea {...register("questionText")} />
      {error.questionText && ( <p className={styles.error}>{error.questionText.message}</p> )}
    </label>
  )
}

function ActiveField({ register }) {
  return(
    <label className={styles.field}>
      Active
      <input
        type="checkbox"
        {...register("isActive", {
          setValueAs: (v) => Boolean(v),
        })}
      />
    </label>
  )
}

function AnswerOptionFields({ register, error }) {
  return(
    <label className={styles.field}>
      Answer Options
      <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Option</th>
            <th>Answers</th>
            <th>Correct Answer</th>
          </tr>
        </thead>

        <tbody>
          {["A", "B", "C", "D"].map((letter, index) => {

            return (
              <tr key={index}>
                <td>{letter}</td>

                <td>
                  <input
                    type="text"
                    {...register(`answerOptions.${index}`)}
                    placeholder="Answer"
                  />
                </td>

                <td>

                  <Radio
                    register={register}
                    name="correctAnswer"
                    value={index}
                  />
           
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>

      
      {error.answerOptions?.map((err, index) =>
        err ? (
          <p key={index} className={styles.error}>
            Option {String.fromCharCode(65 + index)}: {err.message}
          </p>
        ) : null
      )}

      {error.correctAnswer && (
        <p className={styles.error}>
          {error.correctAnswer.message}
        </p>
      )}
    </label>
  )
}

function AdminForms({mode, data, onClose, onSuccess}) {
  const [categories, setCategories] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(questionSchema),
    defaultValues: {
      category: "",
      questionText: "",
      answerOptions: ["", "", "", ""],
      correctAnswer: "",
      isActive: true,
    },
  });

  const answerOptions = useWatch({
    control,
    name: "answerOptions",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const result = await getAllCategories();
      setCategories(result);
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    if (mode !== "edit") return;
    if (!data) return;
    if (categories.length === 0) return;

    const correctIndex = data.answerOptions?.indexOf(data.correctAnswer);

    reset({
      category: data.category?._id ?? "",
      questionText: data.questionText ?? "",
      answerOptions: data.answerOptions ?? ["", "", "", ""],
      correctAnswer: correctIndex >= 0 ? String(correctIndex) : "",
      isActive: !!data.isActive,
    });
  }, [mode, data, categories, reset]);

  const onSubmit = async (formData) => {
    const finalData = {
      categoryID: formData.category,
      questionText: formData.questionText,
      answerOptions: formData.answerOptions,
      correctAnswer: formData.answerOptions[Number(formData.correctAnswer)],
      isActive: formData.isActive,
    };

    try {
      if (mode === "edit") {
        await updateQuestion(data._id, finalData);

        displayToast("success", "Question updated successfully");
      } else {
        await createQuestion(finalData);

        displayToast("success", "Question created successfully");
      }
      
      onSuccess();
      onClose(true);
    } catch (error) {
      displayToast("error", error.message);
    }
  };

  return (
    <form className={styles.container} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.formHeader}>
        {mode === 'create' ? 
          (<h1>Create Question</h1>)
          :
          (<h1>Edit Question</h1>)
        }
        <p>Fill in all required fields below</p>
      </div>

      <hr />
      
      <div className={styles.formBody}>

        <CategoryField register={register} categories={categories} error={errors}/>

        <QuestionTextField register={register} error={errors}/>

        <AnswerOptionFields register={register} answerOptions={answerOptions} error={errors}/>
                    
        <ActiveField register={register} error={errors}/>

      </div>

      <hr />
      
      <div className={styles.formFooter}>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : mode === "edit"
            ? "Save"
            : "Create"}
        </button>
        <button type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}

export default AdminForms
