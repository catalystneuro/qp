// Another page can open a new chat with a first question, as ?q=… (Neurosift's Sift AI button).
// Read once at load, because the router drops the query when it redirects to /chat.

const MAX_LENGTH = 2000;

/** The question in an address's query, trimmed and capped, or nothing. */
export const readStartQuestion = (search: string): string | undefined =>
  new URLSearchParams(search).get("q")?.trim().slice(0, MAX_LENGTH) ||
  undefined;

let pending =
  typeof window === "undefined"
    ? undefined
    : readStartQuestion(window.location.search);

// Drop q from the address, so a reload or a shared link doesn't ask again.
if (pending && typeof window !== "undefined") {
  const url = new URL(window.location.href);
  url.searchParams.delete("q");
  window.history.replaceState(window.history.state, "", url);
}

/** The question from the address, handed out once. */
export const takeStartQuestion = (): string | undefined => {
  const question = pending;
  pending = undefined;
  return question;
};
