import ChatContainer from '@/components/chat/chat-container';
import DocumentViewer from '@/components/common/document-viewer';
import { DownloadPdf } from '@/components/common/download-pdf';
import { UploadModal } from '@/components/common/upload-modal';
import { Button } from '@/components/ui/button';
import { Download, Upload } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

const TestPage = () => {
  // const pdfUrl = '/document.pdf';

  // const handleSendMessage = async (content: string) => {
  //   // Simulate API call with streaming response
  //   return new Promise<AsyncGenerator<string>>((resolve) => {
  //     setTimeout(() => {
  //       async function* streamResponse() {
  //         const response = `I received your message: "${content}". This is a simulated streaming response where each token arrives gradually.`;
  //         for (const char of response) {
  //           yield char;
  //           // Simulate network latency
  //           await new Promise((r) => setTimeout(r, 20));
  //         }
  //       }
  //       resolve(streamResponse());
  //     }, 500);
  //   });
  // };

  // const handleUpload = async (files: File[]) => {
  //   console.log('Files uploaded:', files);
  //   // Handle file upload to your backend
  //   await new Promise((resolve) => setTimeout(resolve, 1000));
  // };

  // const [showUploadModal, setShowUploadModal] = useState(false);

  // const handleUploadSuccess = () => {
  //   toast.info('Upload successfull');
  // };

  // const handleContinue = () => {
  //   toast.info('Continue clicked');
  // };

  // const downloadPdf = () => {
  //   window.print();
  // };

  return (
    <div className="min-h-screen flex flex-col p-4 justify-center items-center gap-2">
      {/* <div className="w-[60rem]">
        <DocumentViewer url={pdfUrl} />
      </div> */}

      {/* <ChatContainer
        fullPage={false}
        onSendMessage={handleSendMessage}
        onUpload={handleUpload}
        enableUpload={true}
        className="h-full"
      /> */}

      {/* <Button onClick={() => setShowUploadModal(true)}>
        <Upload className="w-4 h-4" />
        Upload
      </Button>
      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadSuccess={handleUploadSuccess}
        onContinue={handleContinue}
      /> */}

      {/* <Button onClick={downloadPdf}>
        <Download className="w-4 h-4" />
        Download
      </Button>
      <DownloadPdf /> */}
    </div>
  );
};

export default TestPage;
