
// This API will:
// - Receive the Firebase ID token.
// - Verify it using Firebase Admin.
// - Extract the trusted Firebase UID.
// - Look up the business through Google Apps Script.
// - Check approval status.
// - Return business information

import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

export async function POST(request) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json(
        { success: false, message: "Authentication token required" },
        { status: 400 }
      );
    }

    // 1. Verify Firebase ID token
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    const firebaseUid = decodedToken.uid;

    // 2. Find business using Firebase UID
    const response = await fetch(process.env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        action: "login",
        firebaseUid,
        secret: process.env.POOLMANAGER_SECRET,
      }),
      redirect: "follow",
      cache: "no-store",
    });

    const result = await response.json();

    // 3. Check business lookup result
    if (!response.ok || !result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.message || "Business account not found",
        },
        { status: 403 }
      );
    }

    // 4. Verify returned business belongs to authenticated user
    if (
      result.business.firebaseUID !== firebaseUid ||
      result.business.ownerEmail?.toLowerCase() !==
        decodedToken.email?.toLowerCase()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Business ownership verification failed",
        },
        { status: 403 }
      );
    }

    // 5. Return business details
    return NextResponse.json({
      success: true,
      message: "Login successful",
      business: {
            businessId: result.business.businessId,
            businessName: result.business.businessName,
            ownerEmail: result.business.ownerEmail,
            spreadsheetId: result.business.spreadsheetId,
        },
    });

  } catch (error) {
    console.error("Business login error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify business login",
      },
      { status: 401 }
    );
  }
}
