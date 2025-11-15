"use server";

import { db } from "@/lib/firebase";
import { ref, push, set } from "firebase/database";

export async function POST(req: Request) {
  try {
    const bodyText = await req.text();
    const data = JSON.parse(bodyText);

    if (!data) {
      return Response.json(
        { error: "Invalid request body" },
        { status: 400 }
      );
    }

    const orderRef = ref(db, "orders");
    const newOrderRef = push(orderRef);

    await set(newOrderRef, {
      ...data,
      createdAt: Date.now(),
    });

    return Response.json(
      { success: true, message: "Order stored successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("ORDER API ERROR:", error);
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
