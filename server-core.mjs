export function validateQuery(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { error: "Send a JSON object containing a query." };
  }
  if (typeof payload.query !== "string" || !payload.query.trim()) {
    return { error: "Query is required." };
  }
  const query = payload.query.trim();
  if (query.length > 4000) {
    return { error: "Query is too long (maximum 4000 characters)." };
  }
  return { query };
}

export function jsonResponse(response, status, payload) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(body);
}
