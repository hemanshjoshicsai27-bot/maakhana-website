import { NextResponse } from 'next/server';
import { rtdb } from '@/lib/firebase';
import { ref, push, set, serverTimestamp } from 'firebase/database';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const orderRef = ref(rtdb, 'orders');
    const newOrderRef = push(orderRef);

    await set(newOrderRef, {
      ...data,
      createdAt: serverTimestamp(),
    });
    
    const orderId = newOrderRef.key;

    return NextResponse.json({ success: true, orderId: orderId }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating order:', error);
    return NextResponse.json({ success: false, message: 'An internal server error occurred.', error: error.message }, { status: 500 });
  }
}
