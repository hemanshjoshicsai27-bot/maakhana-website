'use client';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { doc, updateDoc, serverTimestamp, getDoc, getFirestore } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import { AlertCircle, Check, ThumbsDown, Info, Loader2 } from 'lucide-react';
import type { ChefApplication } from '@/lib/types';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { auth, db } from '@/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

function ReviewScore({ name, value, onValueChange }: { name: string, value: number, onValueChange: (val: number) => void}) {
    return (
         <div className="space-y-3">
            <Label>{name} ({value})</Label>
            <Slider defaultValue={[value]} max={100} step={1} onValueChange={(vals) => onValueChange(vals[0])}/>
        </div>
    )
}

export default function ReviewChefPage() {
    const params = useParams();
    const { id } = params;
    const [user] = useAuthState(auth);
    const { toast } = useToast();

    const [application, setApplication] = useState<ChefApplication | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const [scores, setScores] = useState({
        cleanliness: 20,
        validity: 15,
        experience: 10,
        availability: 10,
        compliance: 15,
    });
    const [notes, setNotes] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const docRef = useMemo(() => {
        if (!db || typeof id !== 'string') return null;
        return doc(db, 'chefApplications', id);
    }, [id]);

    useEffect(() => {
        if (!docRef) return;
        const fetchDoc = async () => {
            setIsLoading(true);
            try {
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setApplication({ id: docSnap.id, ...docSnap.data() } as ChefApplication);
                } else {
                    setError(new Error('Application not found.'));
                }
            } catch (e: any) {
                setError(e);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDoc();
    }, [docRef]);


    const handleScoreChange = (name: keyof typeof scores, value: number) => {
        setScores(prev => ({ ...prev, [name]: value }));
    };

    const totalScore = Object.values(scores).reduce((sum, val) => sum + val, 0);

    const handleUpdateStatus = async (status: 'verified' | 'rejected' | 'needs_info') => {
        if (!docRef || !user) return;
        setIsSubmitting(true);
        const reviewData = {
            score: totalScore,
            notes,
            reviewedBy: user.uid,
            reviewedAt: serverTimestamp(),
        };

        try {
            await updateDoc(docRef, { status, review: reviewData });
            toast({ title: 'Success', description: `Application status updated to ${status}.` });
            if (application) {
                setApplication(prev => prev ? { ...prev, status } : null);
            }
        } catch (e: any) {
             toast({ variant: 'destructive', title: 'Error', description: e.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return <div className="container py-12"><Skeleton className="h-96 w-full" /></div>;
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
    
    if (!application) {
         return <div className="container py-12 text-center">Application not found.</div>
    }

    return (
        <div className="container py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Chef Application: {application.fullName}</CardTitle>
                            <CardDescription>ID: {application.id} <Badge className="ml-2">{application.status}</Badge></CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                           {/* Render all application fields here */}
                           <p><strong>Age:</strong> {application.age}</p>
                           <p><strong>Phone:</strong> {application.phone}</p>
                           <p><strong>Address:</strong> {application.address}, {application.city} - {application.pin}</p>
                           <p><strong>Experience:</strong> {application.cookingExperience} years</p>
                           <p><strong>Cuisines:</strong> {application.cuisineSpecialties.join(', ')}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Uploaded Documents</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <h3 className="font-semibold">Selfie</h3>
                            <Image src={application.selfieUrl} alt="Selfie" width={200} height={200} className="rounded-md" />
                            <h3 className="font-semibold">ID Cards</h3>
                            <div className="flex gap-4">
                                <Image src={application.idUrlFront} alt="ID Front" width={300} height={200} className="rounded-md" />
                                <Image src={application.idUrlBack} alt="ID Back" width={300} height={200} className="rounded-md" />
                            </div>
                             <h3 className="font-semibold">Kitchen Photos</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {application.kitchenPhotos.map((url, i) => (
                                    <Image key={i} src={url} alt={`Kitchen photo ${i+1}`} width={400} height={300} className="rounded-md" />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Review & Scoring</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <ReviewScore name="Kitchen Cleanliness" value={scores.cleanliness} onValueChange={v => handleScoreChange('cleanliness', v)} />
                            <ReviewScore name="Document Validity" value={scores.validity} onValueChange={v => handleScoreChange('validity', v)} />
                            <ReviewScore name="Experience & Capacity" value={scores.experience} onValueChange={v => handleScoreChange('experience', v)} />
                            <ReviewScore name="Availability Fit" value={scores.availability} onValueChange={v => handleScoreChange('availability', v)} />
                            <ReviewScore name="Policy Compliance" value={scores.compliance} onValueChange={v => handleScoreChange('compliance', v)} />

                            <div className="pt-4">
                                <p className="text-lg font-bold">Total Score: {totalScore} / 100</p>
                            </div>
                             <div className="pt-4">
                                <Label htmlFor="notes">Review Notes</Label>
                                <Textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Add internal notes..."/>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Admin Actions</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => handleUpdateStatus('verified')} disabled={isSubmitting}>
                                {isSubmitting ? <Loader2 className="animate-spin" /> : <Check className="mr-2"/>} Approve
                            </Button>
                             <Button variant="destructive" className="w-full" onClick={() => handleUpdateStatus('rejected')} disabled={isSubmitting}>
                                {isSubmitting ? <Loader2 className="animate-spin" /> : <ThumbsDown className="mr-2"/>} Reject
                            </Button>
                             <Button variant="outline" className="w-full" onClick={() => handleUpdateStatus('needs_info')} disabled={isSubmitting}>
                                {isSubmitting ? <Loader2 className="animate-spin" /> : <Info className="mr-2"/>} Request More Info
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
