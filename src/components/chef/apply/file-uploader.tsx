'use client';
import { useState, useRef } from 'react';
import { useAuth } from '@/firebase';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UploadCloud, CheckCircle, File as FileIcon } from 'lucide-react';
import Image from 'next/image';

interface FileUploaderProps {
  onUpload: (url: string) => void;
  storagePath: string; // e.g., 'chef-applications/{uid}/selfies'
  fileName: string;
  isMultiple?: boolean;
}

export function FileUploader({ onUpload, storagePath, fileName, isMultiple = false }: FileUploaderProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      uploadFile(file);
    }
  };

  const uploadFile = async (file: File) => {
    const auth = getAuth();
    let currentUser = auth.currentUser;

    try {
      // Sign in anonymously if the user is not authenticated
      if (!currentUser) {
        const userCredential = await signInAnonymously(auth);
        currentUser = userCredential.user;
        toast({
          title: 'Authenticated',
          description: 'Secure connection established for upload.',
        });
      }

      if (!currentUser) {
        throw new Error('Could not authenticate user for upload.');
      }

      const uid = currentUser.uid;
      const storage = getStorage();
      const finalPath = storagePath.replace('{uid}', uid);
      const finalFileName = `${Date.now()}-${fileName}`;
      const storageRef = ref(storage, `${finalPath}/${finalFileName}`);

      const uploadTask = uploadBytesResumable(storageRef, file);

      setUploading(true);
      setFileUrl(null);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(progress);
        },
        (error) => {
          setUploading(false);
          toast({
            variant: 'destructive',
            title: 'Upload Failed',
            description: error.message,
          });
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            setUploading(false);
            setFileUrl(downloadURL);
            onUpload(downloadURL);
            toast({
              title: 'Upload Successful',
              description: 'Your file has been uploaded.',
            });
          });
        }
      );
    } catch (error: any) {
       toast({
            variant: 'destructive',
            title: 'Authentication Error',
            description: error.message || 'There was a problem authenticating for the upload.',
        });
        setUploading(false);
    }
  };
  
  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div>
        <input
            type="file"
            ref={inputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg"
        />
        
        <div 
            className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-6 text-center cursor-pointer hover:bg-muted transition-colors"
            onClick={handleClick}
        >
            {fileUrl && !isMultiple ? (
                 <div className="flex flex-col items-center gap-2">
                    <Image src={fileUrl} alt="Uploaded file preview" width={100} height={100} className="rounded-md object-cover" />
                    <p className="text-sm text-green-600 flex items-center gap-2"><CheckCircle size={16} /> Uploaded Successfully</p>
                </div>
            ) : (
                 <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <UploadCloud size={32} />
                    <p>Click to browse or drag & drop</p>
                    <p className="text-xs">PNG, JPG up to 5MB</p>
                </div>
            )}
        </div>

        {uploading && (
            <div className="mt-4">
                <Progress value={progress} className="w-full" />
                <p className="text-center text-sm mt-2">{Math.round(progress)}%</p>
            </div>
        )}

        {fileUrl && isMultiple && (
             <div className="mt-4 p-2 border rounded-md flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <FileIcon size={16} />
                    <span className="text-sm">Last file uploaded successfully.</span>
                </div>
                <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">View</a>
            </div>
        )}
    </div>
  );
}
