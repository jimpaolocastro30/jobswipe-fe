/** Demo accounts from backend seed (password: password123). */
export const SAMPLE_USERS = [
  {
    email: "alice.sample@example.test",
    role: "job_seeker",
    label: "Alice — job seeker ($350 wallet)",
  },
  {
    email: "bob.sample@example.test",
    role: "recruiter",
    label: "Bob — recruiter ($125 wallet)",
  },
  {
    email: "carol.sample@example.test",
    role: "freelancer",
    label: "Carol — freelancer",
  },
] as const;

export const SAMPLE_PASSWORD = "password123";
