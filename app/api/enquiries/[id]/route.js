// app.patch('/api/enquiries/:id', auth, async (req, res) => {
//   if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Bad id' });
//   if (!['new', 'contacted', 'closed'].includes(req.body?.status)) return res.status(400).json({ message: 'Bad status' });
//   const doc = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).lean();
//   doc ? res.json(doc) : res.status(404).json({ message: 'Not found' });
// });

// app.delete('/api/enquiries/:id', auth, async (req, res) => {
//   if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Bad id' });
//   await Enquiry.findByIdAndDelete(req.params.id);
//   res.json({ ok: true });
// });



import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";
import { verifyAuth } from "@/lib/auth";

// PATCH: Update enquiry status
export async function PATCH(req, { params }) {
  try {
    // JWT authentication
    const authResult = verifyAuth(req);

    if (!authResult.authorized) {
      return NextResponse.json(
        { message: "Please log in again" },
        { status: 401 }
      );
    }

    // Get dynamic ID
    const { id } = await params;

    // Validate MongoDB ObjectId
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "Bad id" },
        { status: 400 }
      );
    }

    const body = await req.json();

    // Validate status
    if (!["new", "contacted", "closed"].includes(body?.status)) {
      return NextResponse.json(
        { message: "Bad status" },
        { status: 400 }
      );
    }

    await connectDB();

    const doc = await Enquiry.findByIdAndUpdate(
      id,
      { status: body.status },
      { new: true, runValidators: true }
    ).lean();

    if (!doc) {
      return NextResponse.json(
        { message: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(doc);

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}


// DELETE: Delete enquiry
export async function DELETE(req, { params }) {
  try {
    // JWT authentication
    const authResult = verifyAuth(req);

    if (!authResult.authorized) {
      return NextResponse.json(
        { message: "Please log in again" },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "Bad id" },
        { status: 400 }
      );
    }

    await connectDB();

    await Enquiry.findByIdAndDelete(id);

    return NextResponse.json({ ok: true });

  } catch (err) {
    console.error(err);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
