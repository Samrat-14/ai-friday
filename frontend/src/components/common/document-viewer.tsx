import { ExternalLink } from 'lucide-react';

type Props = {
  url: string;
};

const DocumentViewer = ({ url }: Props) => {
  return (
    <div className="bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
      <div className="flex items-center justify-between p-4 bg-gray-50 border-b border-gray-300">
        <span className="text-sm font-medium text-gray-700">Document Viewer</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-primary/80 hover:text-primary font-medium transition-all"
        >
          <ExternalLink className="w-4 h-4" />
          Open in new tab
        </a>
      </div>
      <div className="bg-gray-100 p-1">
        <iframe
          src={url}
          className="w-full h-[40rem] bg-white rounded border border-gray-300"
          title="PDF Viewer"
          style={{
            colorScheme: 'light',
          }}
        />
      </div>
    </div>
  );
};

export default DocumentViewer;
