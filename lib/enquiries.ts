import { mutate } from "@/lib/store/db";
import type { Database } from "@/lib/store/types";

/** How long to keep waiting for the database once the owner has been emailed. */
const SAVE_GRACE_MS = 2000;

type Delivery = {
  /** Used in server logs, e.g. "leads". */
  label: string;
  /** Records the enquiry in the database. */
  save: (db: Database) => void;
  /** Emails the owner. */
  notify: () => Promise<unknown>;
  /** Emails the sender a copy. */
  confirm: () => Promise<unknown>;
};

/**
 * Returns true only when the owner has been emailed, because that is what gets
 * someone a reply. The database is a backup: it is allowed to be slow or down
 * (the free Supabase plan pauses when idle) without stopping the email or keeping
 * the visitor waiting. Each failure is logged, so it shows up in Vercel's logs.
 */
export async function deliverEnquiry({ label, save, notify, confirm }: Delivery): Promise<boolean> {
  const saving = mutate(save).then(
    () => true,
    (e) => {
      console.error(`[${label}] not saved:`, e);
      return true;
    }
  );

  const notified = await notify().then(
    () => true,
    (e) => {
      console.error(`[${label}] OWNER NOT EMAILED:`, e);
      return false;
    }
  );

  const [settled] = await Promise.all([
    Promise.race([saving, new Promise<false>((done) => setTimeout(() => done(false), SAVE_GRACE_MS))]),
    notified && confirm().catch((e) => console.error(`[${label}] no copy sent to the sender:`, e))
  ]);
  if (!settled) console.error(`[${label}] not saved: no answer from the database after ${SAVE_GRACE_MS} ms`);

  return notified;
}
