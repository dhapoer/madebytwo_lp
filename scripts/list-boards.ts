// Prints your boards + their IDs. Run: node --env-file=.env --experimental-strip-types scripts/list-boards.ts
const token = process.env.PINTEREST_ACCESS_TOKEN;
if (!token) throw new Error("Missing env var: PINTEREST_ACCESS_TOKEN");

const res = await fetch("https://api.pinterest.com/v5/boards", {
  headers: { Authorization: `Bearer ${token}` },
});
if (!res.ok) throw new Error(`Pinterest ${res.status}: ${await res.text()}`);
const { items } = await res.json();
for (const b of items) console.log(b.id, "→", b.name);
