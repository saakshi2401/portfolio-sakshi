import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { checkSession } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isAdmin = await checkSession();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!clientPromise) {
      return NextResponse.json({ error: "Database not configured" }, { status: 500 });
    }

    const { id } = await params;
    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection = db.collection("projects");

    const updatedData = {
      title: body.title,
      category: body.category,
      categoryLabel: body.categoryLabel,
      color: body.color,
      techStack: body.techStack,
      problem: body.problem,
      solution: body.solution,
      features: body.features,
      illustrationKey: body.illustrationKey || "generic",
      github: body.github
    };

    await collection.updateOne({ id }, { $set: updatedData });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("API PUT Error:", e);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isAdmin = await checkSession();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!clientPromise) {
      return NextResponse.json({ error: "Database not configured" }, { status: 500 });
    }

    const { id } = await params;
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection = db.collection("projects");

    await collection.deleteOne({ id });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("API DELETE Error:", e);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
