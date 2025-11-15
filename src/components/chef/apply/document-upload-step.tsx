'use client';
import { useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from '@/components/ui/form';
import { FileUploader } from '@/components/chef/apply/file-uploader';

export const documentUploadSchema = z.object({
  selfieUrl: z.string().url('Please upload a selfie.'),
  idUrlFront: z.string().url('Please upload the front of your ID.'),
  idUrlBack: z.string().url('Please upload the back of your ID.'),
  kitchenPhotos: z.array(z.string().url()).min(1, 'Please upload at least one kitchen photo.'),
});

export function DocumentUploadStep() {
  const { control } = useFormContext();

  return (
    <div className="space-y-8">
      <FormField
        control={control}
        name="selfieUrl"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Selfie Photo</FormLabel>
            <FormControl>
              <FileUploader
                onUpload={url => field.onChange(url)}
                storagePath="chef-applications/{uid}/selfies"
                fileName="selfie.jpg"
              />
            </FormControl>
            <FormDescription>A clear, recent photo of yourself.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="idUrlFront"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Government ID (Front)</FormLabel>
              <FormControl>
                <FileUploader
                  onUpload={url => field.onChange(url)}
                  storagePath="chef-applications/{uid}/documents"
                  fileName="id-front.jpg"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="idUrlBack"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Government ID (Back)</FormLabel>
              <FormControl>
                <FileUploader
                  onUpload={url => field.onChange(url)}
                  storagePath="chef-applications/{uid}/documents"
                  fileName="id-back.jpg"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

       <FormField
        control={control}
        name="kitchenPhotos"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Kitchen Photos</FormLabel>
            <FormControl>
               <FileUploader
                onUpload={url => field.onChange([...(field.value || []), url])}
                storagePath="chef-applications/{uid}/kitchen"
                fileName={`kitchen-photo-${(field.value || []).length + 1}.jpg`}
                isMultiple
              />
            </FormControl>
            <FormDescription>Upload at least one photo of your kitchen.</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
