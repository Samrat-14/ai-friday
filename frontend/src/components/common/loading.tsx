import { Loader2Icon } from 'lucide-react';
import Logo from '@/components/common/logo';
import { Separator } from '@/components/ui/separator';

const Loading = () => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center gap-4">
      <Logo fontSize="text-3xl" />
      <Separator className="max-w-xs" />
      <div className="flex items-center gap-2 justify-center">
        <Loader2Icon size={16} className="animate-spin stroke-primary" />
        <p className="text-muted-foreground">Just a moment...</p>
      </div>
    </div>
  );
};

export default Loading;
