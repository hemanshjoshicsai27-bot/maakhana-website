import {NextResponse} from 'next/server';

// This is a mock API endpoint.
// In a real application, you would save the order to a database.
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // You can add validation here.
    console.log('Order received:', body);

    // Simulate a delay to mimic a real API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Return a success response
    return NextResponse.json(
      {
        success: true,
        message: 'Order placed successfully!',
        orderId: `MKN-${Date.now()}`,
      },
      {status: 201}
    );
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      {success: false, message: 'Failed to place order.'},
      {status: 500}
    );
  }
}
