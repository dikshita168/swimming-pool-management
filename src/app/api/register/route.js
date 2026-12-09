
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const data = await request.json();

    const response = await fetch(
      process.env.APPS_SCRIPT_URL,
      {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          ...data,
          secret: process.env.POOLMANAGER_SECRET,
        }),
        redirect: "follow",
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      return NextResponse.json(
        { message: result.message || "Registration failed" },
        { status: 400 }
      );
    }

    return NextResponse.json(result);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Unable to register business" },
      { status: 500 }
    );
  }
}
