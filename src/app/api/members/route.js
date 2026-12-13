
import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase-admin";

export async function POST(request) {
  try {
    const { idToken, member } = await request.json();

    if (!idToken || !member) {
      return NextResponse.json(
        { success: false, message: "Missing required data." },
        { status: 400 }
      );
    }

    // 1. Verify Firebase identity
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    const firebaseUid = decodedToken.uid;

    // 2. Validate member information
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
        { success: false, message: "Invalid membership amount." },
        { status: 400 }
      );
    }

    // 3. Send request to Google Apps Script
    const response = await fetch(process.env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        action: "addMember",
        firebaseUid,
        secret: process.env.POOLMANAGER_SECRET,
        member: {
          name: String(member.name).trim(),
          dob: member.dob,
          address: String(member.address).trim(),
          membershipType: String(member.membershipType).trim(),
          amount,
        },
      }),
      redirect: "follow",
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.message || "Unable to save member.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Member added successfully!",
      member: result.member,
    });

  } catch (error) {
    console.error("Add member API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to add member. Please try again.",
      },
      { status: 500 }
    );
  }
}
