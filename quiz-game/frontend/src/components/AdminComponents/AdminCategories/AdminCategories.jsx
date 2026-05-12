import sanitiseInput from "../../../lib/sanitiseInput.js";
import { displayToast } from "../../Toast/displayToast.jsx";
import styles from "./AdminCategories.module.css"
import { useState, useEffect } from "react";
import { getAllCategories, createCategory, updateCategory, deleteCategory } from "../../../lib/api";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import categorySchema from '../../../lib/categorySchema.js';

function AdminCategories() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(categorySchema),
  });

  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");


  const handleCreate = async (formData) => {

    const sanitised = sanitiseInput(formData.categoryName);

    try {
      const newCategory = await createCategory({  categoryName: sanitised  });

      setData((prev) => [newCategory, ...(prev ?? [])]);

      reset();

      displayToast("success", "Category created successfully");

    } catch ( error ) {
      displayToast("error", error.message);
    } 

  }

  const handleUpdate = async (id, originalValue) => {
    const sanitised = sanitiseInput(editValue);

    if (!sanitised) {
      return displayToast("error", "Category name cannot be empty");
    }

    if (sanitised === originalValue) {
      setEditId(null);
      setEditValue("");
      return displayToast("error", "Category name is unchanged. No changes were made.");
    }

    try {
      const updated = await updateCategory(id, {
        categoryName: sanitised
      });

      setData((prev) =>
        prev.map((category) => (category._id === id ? updated : category))
      );

      setEditId(null);
      setEditValue("");

      displayToast("success", "Category successfully updated");

    } catch (error) {
      displayToast("error", error.message);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;
    
    try {
      await deleteCategory(id);

      setData((prev) => prev.filter((category) => category._id !== id));

      displayToast("success", "Category successfully deleted");

    } catch (error) {
      displayToast("error", error.message);
    }
  };

  useEffect( () => {
    async function fetchAllCategories() {
      try {
        setLoading(true);

        const data = await getAllCategories();
        
        setData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAllCategories();
  }, []);

  const categories = data ?? [];


  if (loading) {
    return <section className={styles.container}>Loading Categories...</section>;
  }
  if (error) {
    return <section className={styles.container}>{error}</section>;
  }
  
  return (
    <section className={styles.container}>
      <form 
        className={styles.createCategory} 
        onSubmit={handleSubmit(
          handleCreate, (errors) => {displayToast("error", errors.categoryName?.message);}
        )}
      > 
        <input
          {...register("categoryName")}
          placeholder="Create category..."
          className={styles.input}
        />
      
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create"}
        </button>

      </form>
      {errors.categoryName && (
        <p className={styles.error}>
          {errors.categoryName.message}
        </p>
      )}
      <hr />
      
      <div className={styles.categoryList}>
        {categories.map((category) => (
          <div key={category._id} className={styles.card}>
            {editId !== category._id ? 
              (
                <>
                  <p>{category.categoryName}</p>

                  <span>
                    <button
                      className={styles.firstButton}
                      onClick={() => {
                        setEditId(category._id);
                        setEditValue(category.categoryName);
                      }}
                    >
                      Edit
                    </button>

                    <button 
                      className={styles.dangerButton}
                      onClick={() => handleDelete(category._id)}
                    >
                      Delete
                    </button>
                  </span>
                </>
              ) : (
                <>
                  <input
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                  <span>
                    <button 
                      onClick={() => handleUpdate(category._id, category.categoryName)}
                      className={styles.firstButton}
                    >
                      Save
                    </button>

                    <button 
                      onClick={() => setEditId(null)}
                      className={styles.dangerButton}
                    >
                      Cancel
                    </button>
                  </span>
                </>
              )
            }
            
          </div>
        ))}
      </div>
    </section>
  )
}

export default AdminCategories
