import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import styles from "./UserPage.module.css";

function UserPage() {
  return (
    <main className="app-layout">
      
      <Navbar />

      <div className={styles.container}>
        <h1>User Page.</h1>

        <p>Can start here to allow button that will load the Quiz component here!</p>
      </div>

      <Footer />
    </main>
  )
}

export default UserPage
