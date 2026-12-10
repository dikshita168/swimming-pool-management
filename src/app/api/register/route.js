
import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

export async function POST(request) {
  let firebaseUser = null;
  let stage = "Starting registration";

  try {
    const data = await request.json();

    const {
      businessName,
      ownerName,
      email,
      password,
      phone,
      address,
    } = data;

    // Validate required fields
    if (
      !businessName ||
      !ownerName ||
      !email ||
      !password ||
      !phone ||
      !address
    ) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { success: false, message: "Password must contain at least 8 characters" },
        { status: 400 }
      );
    }

    stage = "Creating Firebase account";

    // 1. Create Firebase Authentication account
    firebaseUser = await adminAuth.createUser({
      email: email.trim().toLowerCase(),
      password,
      displayName: ownerName,
    });

    stage = "Saving business to Google Sheets";

    // 2. Send business details to Google Sheets
    const response = await fetch(process.env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        businessName,
        ownerName,
        email: email.trim().toLowerCase(),
        phone,
        address,
        firebaseUid: firebaseUser.uid,
        secret: process.env.POOLMANAGER_SECRET,
      }),
      redirect: "follow",
      cache: "no-store",
    });

    const result = await response.json();

    // 3. If Google Sheets registration fails, clean up Firebase account
    if (!response.ok || !result.success) {
      await adminAuth.deleteUser(firebaseUser.uid);
      
      return NextResponse.json(
        {
          success: false,
          message: result.message || "Business registration failed",
        },
        { status: 400 }
      );
    }

    // 4. Return success
    return NextResponse.json({
      success: true,
      message: "Business registered successfully",
      businessId: result.businessId,
    });

  } catch (error) {
    console.error("Registration failed:", error.message);

    if (firebaseUser) {
      try {
        await adminAuth.deleteUser(firebaseUser.uid);
        console.log("Firebase account cleanup successful");
      } catch (cleanupError) {
        console.error("Firebase cleanup failed:", cleanupError.message);
      }
    }

    const isDuplicate =
      error.code === "auth/email-already-exists";

    return NextResponse.json(
      {
      success: false,
      message: isDuplicate
        ? "This email already has an account. Please login."
        : error.message || "Unable to register business",
    },
    {
      status: isDuplicate ? 409 : 500,
    }
    );
  }
}
