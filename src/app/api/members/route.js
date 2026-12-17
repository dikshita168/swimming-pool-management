
import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    // 1. Read request
    const body = await request.json();

    const authHeader = request.headers.get("authorization");

    const idToken =
      body.idToken ||
      (authHeader?.startsWith("Bearer ")
        ? authHeader.substring(7)
        : null);

    const member = body.member;

    if (!idToken || !member) {
      return NextResponse.json(
        {
          success: false,
          message: "Missing authentication token or member data.",
        },
        { status: 400 }
      );
    }

    // 2. Verify Firebase user
    const decodedToken = await adminAuth.verifyIdToken(idToken);
    const firebaseUid = decodedToken.uid;

    // 3. Validate member fields
    const requiredFields = [
      "name",
      "dob",
      "address",
      "membershipType",
      "amount",
    ];

    for (const field of requiredFields) {
      if (
        member[field] === undefined ||
        member[field] === null ||
        String(member[field]).trim() === ""
      ) {
        return NextResponse.json(
          {
            success: false,
            message: `Please provide ${field}.`,
          },
          { status: 400 }
        );
      }
    }

    const amount = Number(member.amount);

    if (!Number.isFinite(amount) || amount < 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid membership amount.",
        },
        { status: 400 }
      );
    }

    // 4. Check environment variables
    const appsScriptUrl = process.env.APPS_SCRIPT_URL;
    const secret = process.env.POOLMANAGER_SECRET;

    if (!appsScriptUrl || !secret) {
      throw new Error(
        "Apps Script environment variables are missing."
      );
    }

    // 5. Prepare member data
    const memberData = {
      name: String(member.name).trim(),
      dob: String(member.dob).trim(),
      address: String(member.address).trim(),
      membershipType: String(member.membershipType).trim(),
      amount,
    };

    // 6. Send request to Google Apps Script
    const appsScriptResponse = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        action: "addMember",
        firebaseUid,
        secret,
        member: memberData,
      }),
      redirect: "follow",
      cache: "no-store",
    });

    // 7. Read response
    const responseText = await appsScriptResponse.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Invalid Apps Script response:", responseText);

      throw new Error(
        "Google Apps Script returned an invalid response."
      );
    }

    if (!appsScriptResponse.ok || !result.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            result.message ||
            "Google Sheets could not save the member.",
        },
        { status: 400 }
      );
    }

    // 8. Return success
    return NextResponse.json({
      success: true,
      message: "Member added successfully!",
      member: result.member || memberData,
    });

  } catch (error) {
    console.error("Add Member API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Unable to add member.",
      },
      { status: 500 }
    );
  }
}
