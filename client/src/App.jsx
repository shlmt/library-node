import { useState } from "react";
import { Button } from "primereact/button";
import { useAuth } from "./lib/useAuth.js";
import { useLibrary } from "./lib/useLibrary.js";
import { LoginPage } from "./features/auth/LoginPage.jsx";
import { BooksPage } from "./features/books/BooksPage.jsx";
import { MembersPage } from "./features/members/MembersPage.jsx";
import { DeskPage } from "./features/desk/DeskPage.jsx";

const TABS = [
  { id: "desk", label: "דלפק", icon: "pi-arrow-right-arrow-left", Page: DeskPage },
  { id: "books", label: "ספרים", icon: "pi-book", Page: BooksPage },
  { id: "members", label: "קוראים", icon: "pi-users", Page: MembersPage },
];

export function App() {
  const auth = useAuth();

  if (auth.checking) return null;
  if (!auth.admin) return <LoginPage auth={auth} />;

  return <Library auth={auth} />;
}

function Library({ auth }) {
  const [view, setView] = useState({ tab: "desk", selected: null });
  const library = useLibrary();
  const { Page } = TABS.find((tab) => tab.id === view.tab);

  const go = (tab, selected = null) => setView({ tab, selected });

  const openTab = (tab) => {
    library.clearNotice();
    go(tab);
  };

  return (
    <div className="shell">
      <header className="masthead">
        <div className="brand-row">
          <div className="brand"><span className="brand-mark"><i className="pi pi-book" aria-hidden="true" /></span><div><h1>הספרייה</h1><span>ניהול ספרייה</span></div></div>
        </div>
        <Button className="logout-button" onClick={auth.logout}>
          <i className="pi pi-sign-out" aria-hidden="true" /> יציאה
        </Button>
        <nav aria-label="ניווט ראשי">
          {TABS.map((tab) => (
            <Button
              key={tab.id}
              className="divider-tab"
              aria-current={tab.id === view.tab ? "page" : undefined}
              onClick={() => openTab(tab.id)}
            >
              <i className={`pi ${tab.icon}`} aria-hidden="true" /> {tab.label}
            </Button>
          ))}
        </nav>
      </header>

      <main className={view.selected ? "volume has-selection" : "volume"}>
        {library.loading ? (
          <p className="leaf">טוען את הנתונים...</p>
        ) : (
          <Page library={library} selected={view.selected} go={go} />
        )}
      </main>

      <div className="notice-area" role="status">
        {library.notice && (
          <p className={`notice ${library.notice.kind}`}>
            <span dir="auto">{library.notice.text}</span>
            <Button className="quiet" onClick={library.clearNotice}>סגירה</Button>
          </p>
        )}
      </div>
    </div>
  );
}
