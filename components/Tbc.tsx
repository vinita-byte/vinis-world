// Visible placeholder in development only. Hidden in production so nothing unverified ships.
export function Tbc({ what }: { what: string }) {
  return process.env.NODE_ENV === "production" ? null : <span className="tbc">[TBC: {what}]</span>;
}
