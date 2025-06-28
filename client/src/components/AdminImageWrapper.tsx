import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import ImageReplaceOverlay from './ImageReplaceOverlay';
import { useTranslation } from '@/lib/translationSystem';

interface AdminImageWrapperProps {
  children: React.ReactElement;
  imageId?: number;
  imageUrl: string;
  category?: string;
  className?: string;
}

export default function AdminImageWrapper({ 
  children, 
  imageId, 
  imageUrl, 
  category = 'general',
  className = ''
}: AdminImageWrapperProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [currentImageUrl, setCurrentImageUrl] = useState(imageUrl);
  
  // Only show admin overlay if user is admin and we have an imageId
  const isAdmin = user?.isAdmin;
  const showOverlay = isAdmin && imageId;

  // Clone the child element and update its src if it's an img element
  const enhancedChild = React.cloneElement(children, {
    src: currentImageUrl,
    style: { ...children.props.style }
  });

  if (!showOverlay) {
    return enhancedChild;
  }

  return (
    <div 
      className={`relative group ${className}`}
      onClick={(e) => {
        // Prevent navigation when admin overlay is visible
        if (isAdmin && imageId) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      {enhancedChild}
      <ImageReplaceOverlay
        imageId={imageId}
        currentImageUrl={currentImageUrl}
        imageCategory={category}
        onImageReplaced={(newUrl) => setCurrentImageUrl(newUrl)}
        className="opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </div>
  );
}