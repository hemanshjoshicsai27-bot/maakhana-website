'use client';
import { useCollection } from 'react-firebase-hooks/firestore';
import { useMemo } from 'react';
import { collection, query, where } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { AlertCircle, User, Phone, MapPin } from 'lucide-react';
import type { ChefApplication } from '@/lib/types';
import { auth, db } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

function ChefApplicationCard({ application }: { application: ChefApplication }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                 <CardTitle className="flex items-center gap-2"><User size={20} /> {application.fullName}</CardTitle>
                 <CardDescription className="mt-1">{application.id}</CardDescription>
            </div>
            <Badge variant={application.status === 'pending' ? 'default' : 'secondary'}>{application.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="flex items-center gap-2 text-sm"><Phone size={14} /> {application.phone}</p>
        <p className="flex items-center gap-2 text-sm"><MapPin size={14} /> {application.address}, {application.city}</p>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/admin/chefs/${application.id}`}>Review Application</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

function AdminDashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <Card key={i}>
            <CardHeader><Skeleton className="h-6 w-1/2" /><Skeleton className="h-4 w-3/4 mt-2" /></CardHeader>
            <CardContent className="space-y-3"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /></CardContent>
            <CardFooter><Skeleton className="h-10 w-full" /></CardFooter>
        </Card>
      ))}
    </div>
  );
}

export default function AdminChefsPage() {
  const [user, isUserLoading] = useAuthState(auth);

  const applicationsQuery = useMemo(() => {
    if (!db) return undefined;
    return query(collection(db, 'chefApplications'), where('status', '==', 'pending'));
  }, []);

  const [applicationsSnapshot, isLoading, error] = useCollection(applicationsQuery);
  const applications = applicationsSnapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) as ChefApplication[];

  if (isUserLoading || isLoading) {
    return <AdminDashboardSkeleton />;
  }

  if (!user) {
     return (
        <div className="container py-12">
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Access Denied</AlertTitle>
                <AlertDescription>You must be signed in as an admin to view this page.</AlertDescription>
            </Alert>
        </div>
     )
  }
  
  if (error) {
    return (
        <div className="container py-12">
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error.message}</AlertDescription>
            </Alert>
        </div>
    );
  }

  return (
    <div className="container py-12">
        <div className="mb-8">
            <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
            <p className="text-muted-foreground">Review pending chef applications.</p>
        </div>
        
        {applications && applications.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {applications.map(app => (
                    <ChefApplicationCard key={app.id} application={app} />
                ))}
            </div>
        ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">No pending applications found.</p>
            </div>
        )}
    </div>
  );
}
