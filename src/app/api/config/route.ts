import { NextResponse } from "next/server";
import { getPortfolioConfig, updatePortfolioConfig } from "@/lib/configHelper";
import { checkSession } from "@/lib/auth";

export async function GET() {
  try {
    const config = await getPortfolioConfig();
    return NextResponse.json(config);
  } catch (e: any) {
    console.error("API GET Config error:", e);
    return NextResponse.json({ error: e.message || "Failed to fetch config" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const isAdmin = await checkSession();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    
    // Quick integrity check for schema fields
    if (!body.hero || !body.about || !body.currentlyBuilding || !body.playground || !body.contact) {
      return NextResponse.json({ error: "Invalid configuration schema payload" }, { status: 400 });
    }

    const success = await updatePortfolioConfig(body);
    if (success) {
      return NextResponse.json({ success: true });
    }
    
    return NextResponse.json({ error: "Failed to save configuration" }, { status: 500 });
  } catch (e: any) {
    console.error("API PUT Config error:", e);
    return NextResponse.json({ error: e.message || "Internal Server Error" }, { status: 500 });
  }
}
