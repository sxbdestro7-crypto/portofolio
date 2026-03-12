// Portfolio API Route
// Serves portfolio data to the frontend

import { NextResponse } from "next/server";
import { fetchPortfolioData, clearPortfolioCache } from "@/lib/portfolio/data";

export async function GET() {
  try {
    const data = await fetchPortfolioData();
    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Error in portfolio API:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch portfolio data",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    await clearPortfolioCache();
    return NextResponse.json({
      success: true,
      message: "Cache cleared successfully",
    });
  } catch (error) {
    console.error("Error clearing cache:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to clear cache",
      },
      { status: 500 }
    );
  }
}
