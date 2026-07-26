// Pinterest API config. Set env vars in .env (see .env.example).
function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export const pinterest = {
  appId: required("PINTEREST_APP_ID"),
  appSecret: required("PINTEREST_APP_SECRET"),
  accessToken: required("PINTEREST_ACCESS_TOKEN"),
  boardId: required("PINTEREST_BOARD_ID"),
  apiBase: "https://api.pinterest.com/v5",
};

// Sanity check: fetch the configured board.
export async function getBoard() {
  const res = await fetch(`${pinterest.apiBase}/boards/${pinterest.boardId}`, {
    headers: { Authorization: `Bearer ${pinterest.accessToken}` },
  });
  if (!res.ok) throw new Error(`Pinterest ${res.status}: ${await res.text()}`);
  return res.json();
}
