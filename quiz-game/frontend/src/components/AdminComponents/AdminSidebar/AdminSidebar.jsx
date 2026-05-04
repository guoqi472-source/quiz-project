import styles from './AdminSidebar.module.css'

function AdminSidebar({ items = [], active, onNavigate }) {
  return (
    <aside className={styles.container}>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`${styles.nav} ${active === item.id ? styles.active : ""}`}
        >
          {item.label}
        </button>
      ))}
    </aside>
  )
}

export default AdminSidebar
