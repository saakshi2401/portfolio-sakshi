import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { checkSession } from "@/lib/auth";
import { projectsData } from "@/data/projects";

export async function GET() {
  try {
    if (!clientPromise) {
      // Fallback if no database uri is defined
      return NextResponse.json(projectsData);
    }
    
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection = db.collection("projects");
    
    let dbProjects = await collection.find({}).toArray();
    
    // Seed database if empty
    if (dbProjects.length === 0) {
      await collection.insertMany(projectsData);
      dbProjects = await collection.find({}).toArray();
    }
    
    // Normalize db output (mapping _id to standard string id)
    const normalized = dbProjects.map(p => ({
      id: p.id || p._id.toString(),
      title: p.title,
      category: p.category,
      categoryLabel: p.categoryLabel,
      color: p.color,
      techStack: p.techStack,
      problem: p.problem,
      solution: p.solution,
      features: p.features,
      illustrationKey: p.illustrationKey,
      github: p.github
    }));
    
    return NextResponse.json(normalized);
  } catch (e) {
    console.error("API GET Error:", e);
    // Fallback on database failure
    return NextResponse.json(projectsData);
  }
}

export async function POST(request: Request) {
  try {
    const isAdmin = await checkSession();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    if (!clientPromise) {
      return NextResponse.json({ error: "Database not configured" }, { status: 500 });
    }
    
    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("portfolio");
    const collection = db.collection("projects");
    
    const newProject = {
      id: body.id || `proj-${Date.now()}`,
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
    
    await collection.insertOne(newProject);
    return NextResponse.json({ success: true, project: newProject });
  } catch (e) {
    console.error("API POST Error:", e);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
