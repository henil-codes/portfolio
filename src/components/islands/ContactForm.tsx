import { useState, type SubmitEvent } from "react";
import { PUBLIC_WEB3FORMS_KEY } from "astro:env/client";
import styles from "./ContactForm.module.css";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  | { kind: "error"; message: string };

interface Props {
  fallbackEmail: string;
}

export default function ContactForm({ fallbackEmail }: Props) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...fields,
          access_key: PUBLIC_WEB3FORMS_KEY,
          subject: "New message from henilkumar.com",
        }),
      });
      const json: { success: boolean; message?: string } = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message ?? `Request failed (${res.status})`);
      }
      form.reset();
      setStatus({ kind: "success" });
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Something went wrong",
      });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-name">
          Name
        </label>
        <input
          className={styles.input}
          id="contact-name"
          name="name"
          required
          autoComplete="name"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-email">
          Email
        </label>
        <input
          className={styles.input}
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="contact-message" className={styles.label}>
          Message
        </label>
        <textarea
          className={`${styles.input} ${styles.textarea}`}
          id="contact-message"
          name="message"
          required
        />
      </div>

      <input
        type="checkbox"
        name="botcheck"
        className={styles.honeypot}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button className={styles.submit} type="submit" disabled={sending}>
        {sending ? "sending..." : "Send message"}
      </button>

      <div aria-live="polite">
        {status.kind === "success" && (
          <p className={`${styles.status} ${styles.success}`}>
            Thanks! Your message is on its way. I'll get back to you soon.
          </p>
        )}
        {status.kind === "error" && (
          <p className={`${styles.status} ${styles.error}`}>
            Couldn't send your message ({status.message}). Please email me at{" "}
            <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
