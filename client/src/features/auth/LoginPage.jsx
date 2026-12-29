import { useState } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Field } from "../../components/ui.jsx";

export function LoginPage({ auth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    auth.login(email, password);
  };

  return (
    <div className="login-shell">
      <form className="form login-form" onSubmit={submit}>
        <div className="brand">
          <span className="brand-mark"><i className="pi pi-book" aria-hidden="true" /></span>
          <div><h1>הספרייה</h1><span>כניסת מנהל</span></div>
        </div>

        <Field label="אימייל">
          <InputText
            dir="ltr"
            type="email"
            required
            autoComplete="username"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>

        <Field label="סיסמה">
          <InputText
            dir="ltr"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>

        {auth.error && (
          <p className="notice error" role="alert">
            <span dir="auto">{auth.error}</span>
          </p>
        )}

        <Button type="submit" className="primary" disabled={auth.busy}>כניסה</Button>
      </form>
    </div>
  );
}
