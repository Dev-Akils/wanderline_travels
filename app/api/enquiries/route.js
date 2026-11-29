
// import { NextResponse } from "next/server";
// import connectDB from "@/lib/mongodb";
// import Enquiry from "@/models/Enquiry";
// import { verifyAuth } from "@/middleware/auth";

// // POST: Public enquiry submission
// export async function POST(req) {
//   try {
//     await connectDB();

//     const {
//       name,
//       phone,
//       email,
//       language,
//       destination,
//       travelDate,
//       travellers,
//       message
//     } = await req.json();

//     const doc = await Enquiry.create({
//       name,
//       phone,
//       email,
//       language,
//       destination,
//       travelDate: travelDate || undefined,
//       travellers: travellers || undefined,
//       message
//     });

//     return NextResponse.json(
//       { id: doc._id },
//       { status: 201 }
//     );

//   } catch (err) {
//     if (
//       err.name === "ValidationError" ||
//       err.name === "CastError"
//     ) {
//       return NextResponse.json(
//         { message: "Please check the details you entered" },
//         { status: 400 }
//       );
//     }

//     console.error(err);

//     return NextResponse.json(
//       { message: "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }

// // GET: Protected admin enquiry listing
// export async function GET(req) {
//   try {
//     await connectDB();

//     const authResult = await verifyAuth(req);

//     if (!authResult.authorized) {
//       return NextResponse.json(
//         { message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const enquiries = await Enquiry.find()
//       .sort({ createdAt: -1 })
//       .limit(500)
//       .lean();

//     return NextResponse.json(enquiries);

//   } catch (err) {
//     console.error(err);

//     return NextResponse.json(
//       { message: "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }



import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";
import { verifyAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rateLimit";

// POST: Public enquiry submission
export async function POST(req) {
  try {
    // 20KB request body limit
    const contentLength = Number(
      req.headers.get("content-length") || 0
    );

    if (contentLength > 20 * 1024) {
      return NextResponse.json(
        { message: "Request body too large" },
        { status: 413 }
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      "unknown";

    if (!checkRateLimit(ip, 20, 60)) {
      return NextResponse.json(
        { message: "Too many requests, try again later" },
        { status: 429 }
      );
    }

    const body = await req.json();

    const {
      name,
      phone,
      email,
      language,
      destination,
      travelDate,
      travellers,
      message
    } = body || {};

    await connectDB();

    const doc = await Enquiry.create({
      name,
      phone,
      email,
      language,
      destination,
      travelDate: travelDate || undefined,
      travellers: travellers || undefined,
      message
    });

    return NextResponse.json(
      { id: doc._id },
      { status: 201 }
    );

  } catch (err) {
    if (
      err.name === "ValidationError" ||
      err.name === "CastError"
    ) {
      return NextResponse.json(
        { message: "Please check the details you entered" },
        { status: 400 }
      );
    }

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


// GET: Admin enquiry listing
export async function GET(req) {
  try {
    const authResult = verifyAuth(req);

    if (!authResult.authorized) {
      return NextResponse.json(
        { message: "Please log in again" },
        { status: 401 }
      );
    }

    await connectDB();

    const enquiries = await Enquiry.find()
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();

    return NextResponse.json(enquiries);

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
