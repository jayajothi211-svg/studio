'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { detectWaste } from '@/app/actions';
import { UploadCloud, LoaderCircle, Leaf, Newspaper, Recycle, GlassWater, Magnet } from 'lucide-react';

export function WasteDisposalDialog() {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ wasteType: string; ecoTokensAllocated: number } | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file || !preview) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload an image of your waste item.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await detectWaste(preview);
      if (response.error) {
        throw new Error(response.error);
      }
      setResult(response.data);
      toast({
        title: 'Success!',
        description: `You've earned ${response.data.ecoTokensAllocated} EcoTokens for recycling ${response.data.wasteType}.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Detection Failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetState = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setIsLoading(false);
  }

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      resetState();
    }
  }

  const renderWasteIcon = (wasteType: string) => {
    const iconProps = { className: 'w-16 h-16 text-primary' };
    switch (wasteType.toLowerCase()) {
      case 'organic': return <Leaf {...iconProps} />;
      case 'paper': return <Newspaper {...iconProps} />;
      case 'plastic': return <Recycle {...iconProps} />;
      case 'glass': return <GlassWater {...iconProps} />;
      case 'metal': return <Magnet {...iconProps} />;
      default: return <Recycle {...iconProps} />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg">Dispose Waste</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Dispose Your Waste</DialogTitle>
          <DialogDescription>
            Upload a photo of your waste to get it categorized and earn EcoTokens.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {!preview && (
            <div className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg">
              <UploadCloud className="w-10 h-10 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">Click or drag to upload</p>
              <Input id="waste-image" type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} />
            </div>
          )}
          {preview && (
            <div className="relative w-full h-48">
              <Image src={preview} alt="Waste preview" layout="fill" objectFit="contain" className="rounded-lg" />
            </div>
          )}
          {isLoading && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <LoaderCircle className="w-5 h-5 animate-spin" />
              <span>Analyzing waste...</span>
            </div>
          )}
          {result && (
            <div className="flex flex-col items-center gap-4 p-4 rounded-lg bg-secondary">
                {renderWasteIcon(result.wasteType)}
                <p className="text-lg font-semibold">Detected: {result.wasteType}</p>
                <p className="text-2xl font-bold text-primary">+{result.ecoTokensAllocated} EcoTokens</p>
            </div>
          )}
        </div>
        <DialogFooter>
          {result ? (
            <Button onClick={() => handleOpenChange(false)} className="w-full">Done</Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isLoading || !file} className="w-full">
            {isLoading ? 'Analyzing...' : 'Get Tokens'}
          </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
