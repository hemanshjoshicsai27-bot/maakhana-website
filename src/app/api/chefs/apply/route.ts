import { NextResponse } from 'next/server';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { firebaseAdminConfig } from '@/firebase/admin-config'; // You'll need to create this config

// Initialize Firebase Admin SDK if not already initialized
if (!getApps().length) {
  initializeApp({
    credential: {
        projectId: firebaseAdminConfig.projectId,
        clientEmail: firebaseAdminConfig.clientEmail,
        privateKey: firebaseAdminConfig.privateKey.replace(/\\n/g, '\n'),
    }
  });
}

const db = getFirestore();

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.fullName || !body.phone) {
      return NextResponse.json({ success: false, message: 'Missing required fields.' }, { status: 400 });
    }

    const applicationRef = db.collection('chefApplications').doc();
    const adminTaskRef = db.collection('adminTasks').doc();
    const applicationId = applicationRef.id;

    const applicationData = {
      ...body,
      id: applicationId,
      status: 'pending',
      appliedAt: FieldValue.serverTimestamp(),
    };

    const adminTaskData = {
        id: adminTaskRef.id,
        type: 'review_chef_application',
        chefApplicationId: applicationId,
        status: 'pending',
        createdAt: FieldValue.serverTimestamp(),
    };

    // Use a batch to write both documents atomically
    const batch = db.batch();
    batch.set(applicationRef, applicationData);
    batch.set(adminTaskRef, adminTaskData);
    await batch.commit();

    // In a real app, you would trigger notifications here (e.g., via Pub/Sub and Cloud Functions)
    // For now, we'll just return success.

    return NextResponse.json({ success: true, applicationId });

  } catch (error: any) {
    console.error('Error creating chef application:', error);
    return NextResponse.json({ success: false, message: 'An internal server error occurred.' }, { status: 500 });
  }
}
