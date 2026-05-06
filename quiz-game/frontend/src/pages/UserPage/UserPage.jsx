import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import Quiz from "../../components/Quiz/Quiz";
import styles from "./UserPage.module.css";

function UserPage() {
  return (
    <main className="app-layout">
      
      <Navbar />

      <div className={styles.container}>
        <Quiz />
      </div>

      <Footer />
    </main>
  )
}

export default UserPage
