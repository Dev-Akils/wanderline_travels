
import jwt from "jsonwebtoken";

export function verifyAuth(req) {
  const authHeader = req.headers.get("authorization") || "";

  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : "";

  try {
    if (!token) {
      return { authorized: false };
    }

    jwt.verify(token, process.env.JWT_SECRET);

    return { authorized: true };

  } catch {
    return { authorized: false };
  }
}
