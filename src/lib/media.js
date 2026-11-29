export async function mediaExists(path, kind) {
  try {
    const response = await fetch(path, { method: "HEAD" });
    const type = response.headers.get("content-type") ?? "";
    return response.ok && type.startsWith(kind);
  } catch {
    return false;
  }
}
