// // Admin
// app.post('/api/admin/login', limit(10, 15), (req, res) => {
//   const { email, password } = req.body || {};
//   if (same(email, ADMIN_EMAIL) && same(password, ADMIN_PASSWORD)) {
//     return res.json({ token: jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '8h' }) });
//   }
//   res.status(401).json({ message: 'Wrong email or password' });
// });


// // Admin
// app.post('/api/admin/login', limit(10, 15), (req, res) => {
//   const { email, password } = req.body || {};
//   if (same(email, ADMIN_EMAIL) && same(password, ADMIN_PASSWORD)) {
//     return res.json({ token: jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '8h' }) });
//   }
//   res.status(401).json({ message: 'Wrong email or password' });
// });


import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

import { same } from "@/utils/security";
import { checkRateLimit } from "@/lib/rateLimit";

export async function POST(req) {
  try {
    // Rate limiting: 10 requests per 15 minutes
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      "unknown";

    if (!checkRateLimit(ip, 10, 15)) {
      return NextResponse.json(
        { message: "Too many requests, try again later" },
        { status: 429 }
      );
    }

    const { email, password } = await req.json();

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !JWT_SECRET) {
      throw new Error("Missing admin environment variables");
    }

    // Validate credentials
    if (
      same(email || "", ADMIN_EMAIL) &&
      same(password || "", ADMIN_PASSWORD)
    ) {
      const token = jwt.sign(
        { role: "admin" },
        JWT_SECRET,
        { expiresIn: "8h" }
      );

      return NextResponse.json({ token });
    }

    return NextResponse.json(
      { message: "Wrong email or password" },
      { status: 401 }
    );

  } catch (err) {
    if (err instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Invalid request body" },
        { status: 400 }
      );
    }

    console.error(err);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
