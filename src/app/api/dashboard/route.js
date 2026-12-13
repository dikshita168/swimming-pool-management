
import { NextResponse } from "next/server";

import {
  initializeApp,
  getApps,
  cert,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";

export const dynamic = "force-dynamic";

function getFirebaseAdmin() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Firebase Admin configuration is missing.");
  }

  return initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey: privateKey.replace(/\\n/g, "\n"),
    }),
  });
}

export async function GET(request) {
  try {
    // 1. Check Firebase authorization
    const authorization = request.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    // 2. Verify Firebase ID token
    const idToken = authorization.slice(7);

    const firebaseAdmin = getFirebaseAdmin();

    const decodedToken = await getAuth(firebaseAdmin)
      .verifyIdToken(idToken);

    const firebaseUid = decodedToken.uid;

    // 3. Check Google Apps Script configuration
    const scriptUrl = process.env.APPS_SCRIPT_URL;
    const secret = process.env.POOLMANAGER_SECRET;

    if (!scriptUrl || !secret) {
      console.error("Missing Apps Script environment variables:", {
        GOOGLE_APPS_SCRIPT_URL: !scriptUrl,
        POOLMANAGER_SECRET: !secret,
      });

      return NextResponse.json(
        {
          success: false,
          message: "Google Apps Script configuration is missing.",
          missing: {
            GOOGLE_APPS_SCRIPT_URL: !scriptUrl,
            POOLMANAGER_SECRET: !secret,
          },
        },
        { status: 500 }
      );
    }

    // 4. Call Google Apps Script
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        action: "dashboard",
        firebaseUid,
        secret,
      }),
      cache: "no-store",
      redirect: "follow",
    });

    // 5. Parse response
    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Invalid Apps Script response:", responseText);

      throw new Error("Google Apps Script returned invalid JSON.");
    }

    if (!response.ok || !result.success) {
      console.error("Apps Script dashboard error:", result);

      return NextResponse.json(
        {
          success: false,
          message: result.message || "Business data not found.",
        },
        { status: 400 }
      );
    }

    // 6. Validate dashboard data
    if (!result.business || !result.stats) {
      throw new Error("Business or dashboard statistics are missing.");
    }

    // 7. Return dashboard data
    return NextResponse.json({
      success: true,
      data: {
        business: {
          businessName: result.business.businessName,
          role: "Business Owner",
          supportEmail: result.business.ownerEmail,
        },
        stats: result.stats,
        recentMembers: result.recentMembers || [],
        expiringMembers: result.expiringMembers || [],
      },
    });

  } catch (error) {
    console.error("Dashboard API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Internal server error.",
      },
      { status: 500 }
    );
  }
}
