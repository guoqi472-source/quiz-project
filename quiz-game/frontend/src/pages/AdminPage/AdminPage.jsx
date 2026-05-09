import AdminSidebar from '../../components/AdminComponents/AdminSidebar/AdminSidebar'
import Navbar from '../../components/Navbar/Navbar'
import { useState, useEffect } from 'react';
import styles from "./AdminPage.module.css"
import Footer from "../../components/Footer/Footer"
import AdminDashboard from '../../components/AdminComponents/AdminDashboard/AdminDashboard';
import AdminUsers from '../../components/AdminComponents/AdminUsers/AdminUsers';
import AdminQuestions from '../../components/AdminComponents/AdminQuestions/AdminQuestions';
import AdminCategories from '../../components/AdminComponents/AdminCategories/AdminCategories';
import AdminBulkImport from '../../components/AdminComponents/AdminBulkImport/AdminBulkImport';

const adminSections = {
  dashboard: { label: "Dashboard", component: AdminDashboard,  },
  users: { label: "Users", component: AdminUsers,  },
  questions: { label: "Questions", component: AdminQuestions,  },
  categories: { label: "Categories", component: AdminCategories,  },
  bulkImport: { label: "Bulk Import", component: AdminBulkImport  },
}

const sidebarItems = Object.entries(adminSections).map(
  ([id, obj]) => ({
    id,
    label: obj.label,
  })
);

function AdminPage() {

  const getInitialSection = () => {
    const hash = window.location.hash.replace('#', '');

    return ( adminSections[hash] ? hash : 'dashboard' );
  };

  const [active, setActive] = useState(getInitialSection());

  useEffect(() => {
    window.location.hash = active;
  }, [active]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);

      if (adminSections[hash]) {
        setActive(hash);
      }
    };

    window.onhashchange = handleHashChange;

  }, []);

  const ActiveComponent = adminSections[active]?.component || AdminDashboard;

  return (
    <main className='app-layout'>
      <Navbar 
        links={[
          { id: "admin-workspace", label: "Workspace", path: `/admin#${active}` },
          { id: "admin-register", label: "Create Admin", path: "/admin/register" },
        ]}
      />
      
      <div className={styles.pageContent}>
        <AdminSidebar 
          items={sidebarItems}
          active={active}
          onNavigate={setActive}
        />

        <div>
          <ActiveComponent />
        </div>
      </div>

      <Footer />
      
    </main>
  )
}

export default AdminPage
