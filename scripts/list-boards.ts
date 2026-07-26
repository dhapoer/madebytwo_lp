// Prints your boards + their IDs. Run: node --env-file=.env --experimental-strip-types scripts/list-boards.ts
import { pinterest } from "../src/lib/server/pinterest";

const res = await fetch(`${pinterest.apiBase}/boards`, {
  headers: { Authorization: `Bearer ${pinterest.accessToken}` },
});
if (!res.ok) throw new Error(`Pinterest ${res.status}: ${await res.text()}`);
const { items } = await res.json();
for (const b of items) console.log(b.id, "→", b.name);
