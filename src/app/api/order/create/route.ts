import { NextResponse } from 'next/server';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { app } from '@/lib/firebase'; // Import the initialized app

const db = getFirestore(app);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.thaliId || !body.phone || !body.address) {
      return NextResponse.json({ success: false, message: 'Missing required fields.' }, { status: 400 });
    }

    const orderData = {
      ...body,
      status: 'placed',
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(collection(db, 'orders'), orderData);

    return NextResponse.json(
      {
        success: true,
        message: 'Order placed successfully!',
        orderId: docRef.id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to place order.', error: error.message },
      { status: 500 }
    );
  }
}
