import { useState } from "react";
import { useLibrary } from "./lib/useLibrary.js";
import { BooksPage } from "./features/books/BooksPage.jsx";
import { MembersPage } from "./features/members/MembersPage.jsx";
import { DeskPage } from "./features/desk/DeskPage.jsx";

const TABS = [
  { id: "desk", label: "דלפק", Page: DeskPage },
  { id: "books", label: "ספרים", Page: BooksPage },
  { id: "members", label: "קוראים", Page: MembersPage },
];

export function App() {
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
        <h1>הספרייה</h1>
        <nav aria-label="ניווט ראשי">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className="divider-tab"
              aria-current={tab.id === view.tab ? "page" : undefined}
              onClick={() => openTab(tab.id)}
            >
              {tab.label}
            </button>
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
            <button className="quiet" onClick={library.clearNotice}>סגירה</button>
          </p>
        )}
      </div>
    </div>
  );
}
