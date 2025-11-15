// This file should be populated with your service account credentials
// and ideally loaded from environment variables for security.
// DO NOT commit service account keys to your repository.

export const firebaseAdminConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL || '',
  privateKey: process.env.FIREBASE_PRIVATE_KEY || '',
};
