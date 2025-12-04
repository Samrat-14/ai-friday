import { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, File, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess?: () => void;
  onContinue?: () => void;
}

type UploadStep = 'idle' | 'uploading' | 'processing' | 'complete' | 'error';

export function UploadModal({ isOpen, onClose, onUploadSuccess, onContinue }: UploadModalProps) {
  const [step, setStep] = useState<UploadStep>('idle');
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const [contractName, setContractName] = useState('');
  const [contractCounterparty, setContractCounterparty] = useState('');
  const [error, setError] = useState<string>('');
  const [analysisData, setAnalysisData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFileName(selectedFile.name);
      setFile(selectedFile);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!file || !contractName) return;

    try {
      setStep('uploading');
      setError('');
      setProgress(0);

      const uploadFormData = new FormData();
      uploadFormData.append('file', file);
      uploadFormData.append('contractName', contractName);
      uploadFormData.append('counterparty', contractCounterparty);

      console.log('Starting file upload to API...');

      // const uploadResponse = await fetch('/api/contracts/upload', {
      //   method: 'POST',
      //   body: uploadFormData,
      // });

      // if (!uploadResponse.ok) {
      //   const errorData = await uploadResponse.json();
      //   throw new Error(errorData.error || 'Upload failed');
      // }

      // const uploadData = await uploadResponse.json();
      // const contractId = uploadData.contractId;

      // console.log('File uploaded successfully, contractId:', contractId);

      for (let i = progress; i < 100; i += 15) {
        await new Promise((resolve) => setTimeout(resolve, 150));
        setProgress(Math.min(i, 99));
      }

      setStep('processing');
      setProgress(0);

      console.log('Starting contract analysis...');

      // const analyzeResponse = await fetch(`/api/contracts/${contractId}/analyze`, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      // });

      // if (!analyzeResponse.ok) {
      //   const errorData = await analyzeResponse.json();
      //   throw new Error(errorData.error || 'Analysis failed');
      // }

      // const analysis = await analyzeResponse.json();

      // console.log('Analysis complete, response:', analysis);

      for (let i = progress; i < 100; i += 20) {
        await new Promise((resolve) => setTimeout(resolve, 150));
        setProgress(Math.min(i, 99));
      }

      setProgress(100);
      // setAnalysisData(analysis);
      setStep('complete');

      if (onUploadSuccess) {
        onUploadSuccess();
      }
    } catch (err) {
      console.error('Upload/analysis error:', err);
      setStep('error');
      setError(err instanceof Error ? err.message : 'An error occurred during upload or analysis');
    }
  };

  const handleContinue = () => {
    if (onContinue) {
      onContinue();
    }
    setStep('idle');
    setFile(null);
    setFileName('');
    setProgress(0);
    setContractName('');
    setContractCounterparty('');
    setAnalysisData(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Upload Contract</DialogTitle>
          <DialogDescription>Upload a PDF or DOCX file for AI analysis</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {step === 'idle' && (
            <>
              <div className="space-y-2">
                <Label htmlFor="contract-name" className="text-foreground">
                  Contract Name
                </Label>
                <Input
                  id="contract-name"
                  placeholder="e.g., Service Agreement - Acme Corp"
                  value={contractName}
                  onChange={(e) => setContractName(e.target.value)}
                  className="border-border"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="counterparty" className="text-foreground">
                  Counterparty (Optional)
                </Label>
                <Input
                  id="counterparty"
                  placeholder="e.g., Acme Corporation"
                  value={contractCounterparty}
                  onChange={(e) => setContractCounterparty(e.target.value)}
                  className="border-border"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Document</Label>
                <div className="relative">
                  <Input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/20 px-6 py-8 hover:border-primary/50 hover:bg-secondary/40 transition-colors"
                  >
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <span className="mt-2 text-sm font-medium text-foreground">
                      Click to upload or drag and drop
                    </span>
                    <span className="text-xs text-muted-foreground">PDF or DOCX (max 50MB)</span>
                  </label>
                </div>

                {fileName && (
                  <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/30 p-3">
                    <File className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{fileName}</span>
                  </div>
                )}
              </div>
            </>
          )}

          {(step === 'uploading' || step === 'processing' || step === 'complete') && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    {step === 'uploading' && 'Uploading file...'}
                    {step === 'processing' && 'Processing & Analyzing...'}
                    {step === 'complete' && 'Analysis complete!'}
                  </span>
                  {(step === 'uploading' || step === 'processing') && (
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  )}
                  {step === 'complete' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground">{progress}%</p>
              </div>

              {step === 'processing' && (
                <div className="space-y-2 rounded-lg border border-border bg-secondary/30 p-3">
                  <p className="text-xs font-medium text-foreground">Processing steps:</p>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                      OCR & Text Extraction
                    </li>
                    <li className="flex items-center gap-2">
                      <Loader2 className="h-3 w-3 animate-spin text-primary" />
                      Risk Analysis
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full border border-muted-foreground" />
                      Compliance Checks
                    </li>
                  </ul>
                </div>
              )}

              {step === 'complete' && (
                <div className="rounded-lg border border-low-risk/20 bg-low-risk/10 p-3">
                  <p className="text-sm font-medium text-low-risk">
                    Contract uploaded and analyzed successfully!
                  </p>
                  <p className="text-xs text-low-risk/80">
                    You can now view the detailed analysis.
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 'error' && (
            <div className="rounded-lg border border-critical/20 bg-critical/10 p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-critical mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-critical">Upload failed</p>
                  <p className="text-xs text-critical/80">{error}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            {step === 'idle' && (
              <>
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 border-border bg-transparent"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleUpload}
                  disabled={!file || !contractName}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Upload & Analyze
                </Button>
              </>
            )}
            {step !== 'idle' && step !== 'complete' && step !== 'error' && (
              <Button disabled className="w-full bg-primary">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </Button>
            )}
            {step === 'complete' && (
              <Button onClick={handleContinue} className="w-full bg-primary hover:bg-primary/90">
                Continue
              </Button>
            )}
            {step === 'error' && (
              <>
                <Button
                  variant="outline"
                  onClick={() => setStep('idle')}
                  className="flex-1 border-border bg-transparent"
                >
                  Try Again
                </Button>
                <Button onClick={onClose} className="flex-1 bg-primary hover:bg-primary/90">
                  Close
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
