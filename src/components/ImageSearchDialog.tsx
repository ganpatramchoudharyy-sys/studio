'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { visualProductSearch, type VisualProductSearchOutput } from '@/ai/flows/customer-visual-product-search';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Camera, Upload, X, Search, Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface ImageSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ImageSearchDialog({ open, onOpenChange }: ImageSearchDialogProps) {
  const { toast } = useToast();
  const [isSearching, startSearchTransition] = useTransition();

  const [mode, setMode] = useState<'idle' | 'camera' | 'preview'>('idle');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<VisualProductSearchOutput['recommendedProducts']>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  const cleanupCamera = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    if (mode !== 'camera') {
      cleanupCamera();
      return;
    }

    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        setMode('idle');
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }
    };

    getCameraPermission();

    return cleanupCamera;
  }, [mode, toast]);
  
  useEffect(() => {
    // When the dialog closes, reset everything.
    if (!open) {
      setMode('idle');
      setCapturedImage(null);
      setRecommendations([]);
      cleanupCamera();
    }
  }, [open]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d')?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      const dataUri = canvas.toDataURL('image/jpeg');
      setCapturedImage(dataUri);
      setMode('preview');
      cleanupCamera();
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
        setMode('preview');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSearch = () => {
    if (!capturedImage) return;

    setRecommendations([]);
    startSearchTransition(async () => {
      try {
        const result = await visualProductSearch({ imageDataUri: capturedImage });
        setRecommendations(result.recommendedProducts);
      } catch (error) {
        console.error('Visual search failed:', error);
        toast({
          variant: 'destructive',
          title: 'Search Failed',
          description: 'Could not get recommendations at this time.',
        });
      }
    });
  };

  const reset = () => {
    setCapturedImage(null);
    setRecommendations([]);
    setMode('idle');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Search with an Image</DialogTitle>
          <DialogDescription>
            Use your camera or upload an image to find similar products.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          {mode === 'idle' && (
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" size="lg" onClick={() => setMode('camera')}>
                <Camera className="mr-2" /> Use Camera
              </Button>
              <Button variant="outline" size="lg" onClick={() => fileInputRef.current?.click()}>
                <Upload className="mr-2" /> Upload Image
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileSelect}
              />
            </div>
          )}

          {mode === 'camera' && (
            <div className="space-y-4">
               <div className="relative aspect-video w-full bg-muted rounded-md overflow-hidden">
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                <canvas ref={canvasRef} className="hidden" />
              </div>

              {hasCameraPermission === false && (
                <Alert variant="destructive">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access in your browser to use this feature.
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex justify-center gap-4">
                <Button onClick={handleCapture} disabled={hasCameraPermission !== true} size="lg">
                  <Camera className="mr-2" /> Capture
                </Button>
                 <Button variant="ghost" onClick={() => setMode('idle')}>Cancel</Button>
              </div>
            </div>
          )}

          {(mode === 'preview' || recommendations.length > 0) && capturedImage && (
            <div className="space-y-6">
              <div className="relative">
                <Image src={capturedImage} alt="Captured for search" width={600} height={400} className="rounded-md object-contain max-h-64 w-full" />
                <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={reset}>
                  <X />
                </Button>
              </div>

              {recommendations.length === 0 && (
                <Button onClick={handleSearch} disabled={isSearching} className="w-full" size="lg">
                  {isSearching ? <Loader2 className="mr-2 animate-spin" /> : <Search className="mr-2" />}
                  {isSearching ? 'Searching for products...' : 'Find Products'}
                </Button>
              )}

              {isSearching && recommendations.length === 0 && (
                 <div className="text-center p-8">
                  <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                  <p className="mt-4 text-muted-foreground">Analyzing your image...</p>
                 </div>
              )}

              {recommendations.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold mb-4">Similar Products</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {recommendations.map(product => (
                      <Card key={product.id}>
                        <CardContent className="p-4">
                          <Image src={`https://picsum.photos/seed/${product.id}/400/300`} alt={product.name} width={400} height={300} className="w-full h-32 object-cover rounded-md mb-4" />
                          <h4 className="font-semibold">{product.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{product.reason}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
