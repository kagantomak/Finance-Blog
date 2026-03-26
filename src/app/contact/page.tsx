"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());

    try {
      console.log("contact:", payload);
      setStatus("sent");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-6 mt-6 w-full pl-8 pr-4">
      <h1 className="text-2xl font-semibold text-black">Contact</h1>
      <p className="text-neutral-700">
        Have a question, comment, or just want to say hello? I'm always happy to hear from you!
        <br />
        Send a note.
      </p>

      <form
        onSubmit={onSubmit}
        className="w-full max-w-none space-y-4 rounded-lg border border-neutral-200 bg-black p-6 text-white shadow-lg"
      >
        <div className="grid gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Your name
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full rounded bg-neutral-900 border border-neutral-700 px-3 py-2 text-white placeholder-neutral-400 outline-none focus:ring focus:ring-white/40"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded bg-neutral-900 border border-neutral-700 px-3 py-2 text-white placeholder-neutral-400 outline-none focus:ring focus:ring-white/40"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="Message" className="text-sm font-medium">
            Message
          </label>
          <textarea
            id="Message"
            name="Message"
            required
            rows={6}
            className="w-full rounded bg-neutral-900 border border-neutral-700 px-3 py-2 text-white placeholder-neutral-400 outline-none focus:ring focus:ring-white/40"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-white px-4 py-2 font-medium text-black hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send"}
        </button>

        {status === "sent" && (
          <p className="text-sm text-green-400 mt-2">Thanks — I got it.</p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-400 mt-2">Something went wrong. Try again.</p>
        )}
      </form>
    </div>
  );
}
