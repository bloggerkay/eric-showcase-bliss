import { Button } from '@/components/ui/button';
import { FileDown } from 'lucide-react';

interface ResumeDownloadButtonProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showIcon?: boolean;
  label?: string;
}

const ResumeDownloadButton = ({
  variant = 'default',
  size = 'default',
  className = '',
  showIcon = true,
  label = 'Download Resume'
}: ResumeDownloadButtonProps) => {
  const handleDownload = () => {
    window.print();
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={`resume-download-btn ${className}`}
      onClick={handleDownload}
    >
      {showIcon && <FileDown className="w-4 h-4 mr-2" />}
      {label}
    </Button>
  );
};

export default ResumeDownloadButton;
