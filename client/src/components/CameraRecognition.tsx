import React, { useState, useRef, useCallback } from 'react';
import { Camera, Upload, X, Loader2, Info, Clock, User, MapPin } from 'lucide-react';
import { useTranslation } from '../lib/translationSystem';
import { supabase } from '../lib/supabaseClient';

interface RecognitionResult {
  objectName: string;
  description: string;
  isHistorical: boolean;
  creator?: string;
  creationDate?: string;
  historicalSignificance?: string;
  location?: string;
  culturalContext?: string;
  additionalFacts?: string[];
}

export const CameraRecognition: React.FC = () => {
  const { t, language } = useTranslation();
  
  // Enhanced translation helper with camera-specific fallbacks
  const ct = (key: string, fallback: string) => {
    const cameraTranslations: Record<string, Record<string, string>> = {
      'camera.object_recognition': {
        en: 'Object Recognition',
        vi: 'Nhận Diện Đối Tượng',
        zh: '物体识别',
        es: 'Reconocimiento de Objetos',
        fr: 'Reconnaissance d\'Objets'
      },
      'camera.description': {
        en: 'Description',
        vi: 'Mô Tả',
        zh: '描述',
        es: 'Descripción',
        fr: 'Description'
      },
      'camera.take_photo': {
        en: 'Take Photo',
        vi: 'Chụp Ảnh',
        zh: '拍照',
        es: 'Tomar Foto',
        fr: 'Prendre une Photo'
      },
      'camera.use_device_camera': {
        en: 'Use device camera',
        vi: 'Sử dụng camera thiết bị',
        zh: '使用设备相机',
        es: 'Usar cámara del dispositivo',
        fr: 'Utiliser la caméra de l\'appareil'
      },
      'camera.upload_photo': {
        en: 'Upload Photo',
        vi: 'Tải Ảnh Lên',
        zh: '上传照片',
        es: 'Subir Foto',
        fr: 'Télécharger Photo'
      },
      'camera.choose_from_gallery': {
        en: 'Choose from gallery',
        vi: 'Chọn từ thư viện',
        zh: '从图库选择',
        es: 'Elegir de galería',
        fr: 'Choisir dans la galerie'
      },
      'camera.capture': {
        en: 'Capture',
        vi: 'Chụp',
        zh: '捕获',
        es: 'Capturar',
        fr: 'Capturer'
      },
      'camera.cancel': {
        en: 'Cancel',
        vi: 'Hủy',
        zh: '取消',
        es: 'Cancelar',
        fr: 'Annuler'
      },
      'camera.analyze_image': {
        en: 'Analyze Image',
        vi: 'Phân Tích Hình Ảnh',
        zh: '分析图像',
        es: 'Analizar Imagen',
        fr: 'Analyser l\'Image'
      },
      'camera.analyzing': {
        en: 'Analyzing...',
        vi: 'Đang phân tích...',
        zh: '正在分析...',
        es: 'Analizando...',
        fr: 'Analyse en cours...'
      },
      'camera.creator': {
        en: 'Creator',
        vi: 'Tác Giả',
        zh: '创作者',
        es: 'Creador',
        fr: 'Créateur'
      },
      'camera.creation_date': {
        en: 'Creation Date',
        vi: 'Ngày Tạo',
        zh: '创建日期',
        es: 'Fecha de Creación',
        fr: 'Date de Création'
      },
      'camera.location': {
        en: 'Location',
        vi: 'Vị Trí',
        zh: '位置',
        es: 'Ubicación',
        fr: 'Emplacement'
      },
      'camera.historical_significance': {
        en: 'Historical Significance',
        vi: 'Ý Nghĩa Lịch Sử',
        zh: '历史意义',
        es: 'Significado Histórico',
        fr: 'Signification Historique'
      },
      'camera.cultural_context': {
        en: 'Cultural Context',
        vi: 'Bối Cảnh Văn Hóa',
        zh: '文化背景',
        es: 'Contexto Cultural',
        fr: 'Contexte Culturel'
      },
      'camera.additional_facts': {
        en: 'Additional Facts',
        vi: 'Thông Tin Thêm',
        zh: '其他信息',
        es: 'Información Adicional',
        fr: 'Informations Supplémentaires'
      },
      'camera.permission_denied': {
        en: 'Camera permission denied. Please allow camera access in your browser settings and try again.',
        vi: 'Quyền truy cập camera bị từ chối. Vui lòng cho phép truy cập camera trong cài đặt trình duyệt và thử lại.',
        zh: '相机权限被拒绝。请在浏览器设置中允许相机访问并重试。',
        es: 'Permiso de cámara denegado. Por favor permite el acceso a la cámara en la configuración del navegador e inténtalo de nuevo.',
        fr: 'Permission de caméra refusée. Veuillez autoriser l\'accès à la caméra dans les paramètres du navigateur et réessayer.'
      },
      'camera.permission_failed': {
        en: 'Unable to access camera. Please try uploading an image instead.',
        vi: 'Không thể truy cập camera. Vui lòng thử tải lên hình ảnh thay thế.',
        zh: '无法访问相机。请尝试上传图片。',
        es: 'No se puede acceder a la cámara. Por favor intenta subir una imagen en su lugar.',
        fr: 'Impossible d\'accéder à la caméra. Veuillez essayer de télécharger une image à la place.'
      },
      'camera.page_description': {
        en: 'Discover the history behind what you see',
        vi: 'Khám phá lịch sử đằng sau những gì bạn nhìn thấy',
        zh: '发现您所看到的历史背景',
        es: 'Descubre la historia detrás de lo que ves',
        fr: 'Découvrez l\'histoire derrière ce que vous voyez'
      }
    };
    
    // First try the regular translation system
    const translation = t(key);
    if (translation && translation !== key) {
      return translation;
    }
    
    // Then try camera-specific translations
    const cameraTranslation = cameraTranslations[key]?.[language];
    if (cameraTranslation) {
      return cameraTranslation;
    }
    
    // Fall back to English if current language not available
    const englishTranslation = cameraTranslations[key]?.['en'];
    if (englishTranslation) {
      return englishTranslation;
    }
    
    // Finally, use the provided fallback
    return fallback;
  };
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RecognitionResult | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isCameraLoading, setIsCameraLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = useCallback(async () => {
    try {
      console.log('Starting camera...');
      setIsCameraLoading(true);
      
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Camera not supported on this device. Please try uploading an image instead.');
        setIsCameraLoading(false);
        return;
      }

      console.log('Requesting camera permission...');
      
      // Request camera permission with back camera preference
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: {
          facingMode: { ideal: 'environment' }, // Use back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      console.log('Camera stream obtained:', stream);
      console.log('Stream tracks:', stream.getTracks().map(track => ({
        kind: track.kind,
        enabled: track.enabled,
        readyState: track.readyState
      })));
      
      console.log('🔍 Checking video ref and stream...', {
        hasVideoRef: !!videoRef.current,
        hasStream: !!stream,
        streamTracks: stream.getTracks().length
      });
      
      if (videoRef.current && stream) {
        console.log('✅ Setting video source...');
        const video = videoRef.current;
        
        // Force visibility before setting stream
        video.style.display = 'block';
        video.style.visibility = 'visible';
        video.style.opacity = '1';
        video.style.width = '100%';
        video.style.height = '320px';
        video.style.backgroundColor = '#000000';
        
        video.srcObject = stream;
        streamRef.current = stream;
        console.log('✅ Stream attached to video element');
        
        // Set camera open first
        setIsCameraOpen(true);
        console.log('✅ Camera open state set to true');
        
        // Force immediate play
        const forcePlay = () => {
          if (video && stream) {
            console.log('🎬 Force playing video with stream tracks:', stream.getTracks().length);
            console.log('🎬 Video ready state before play:', video.readyState);
            console.log('🎬 Video paused before play:', video.paused);
            console.log('🎬 Video muted:', video.muted);
            console.log('🎬 Video autoplay:', video.autoplay);
            console.log('🎬 Video playsInline:', video.playsInline);
            
            video.play()
              .then(() => {
                console.log('✅ Video playing successfully!');
                console.log('✅ Video ready state after play:', video.readyState);
                console.log('✅ Video paused after play:', video.paused);
                setIsCameraLoading(false);
              })
              .catch(error => {
                console.error('❌ Video play failed:', error);
                console.error('❌ Video error details:', {
                  readyState: video.readyState,
                  paused: video.paused,
                  muted: video.muted,
                  srcObject: !!video.srcObject
                });
                setIsCameraLoading(false);
              });
          } else {
            console.error('❌ Cannot play - missing video or stream');
          }
        };

        // Multiple attempts to start video
        setTimeout(forcePlay, 100);
        setTimeout(forcePlay, 500);
        setTimeout(forcePlay, 1000);

        // Immediate attempt
        forcePlay();

        // Force stop loading after 3 seconds regardless
        setTimeout(() => {
          console.log('🕐 Timeout - forcing camera to show');
          setIsCameraLoading(false);
          
          console.log('Final debug state:', {
            videoElement: !!video,
            streamAttached: !!video.srcObject,
            streamTracks: stream.getTracks().map(t => t.kind),
            videoReadyState: video.readyState,
            videoPaused: video.paused,
            videoStyle: video.style.cssText
          });
        }, 3000);
      } else {
        console.error('❌ Missing video ref or stream!', {
          hasVideoRef: !!videoRef.current,
          hasStream: !!stream
        });
        
        // Try direct DOM approach if ref isn't working
        const videoElement = document.querySelector('video[data-camera="true"]');
        if (videoElement && stream) {
          console.log('🔄 Using direct DOM approach for video element');
          videoElement.srcObject = stream;
          videoElement.play().then(() => {
            console.log('✅ Direct DOM video playing successfully!');
            setIsCameraLoading(false);
          }).catch(error => {
            console.error('❌ Direct DOM video play failed:', error);
            setIsCameraLoading(false);
          });
        }
        
        // Force camera to show anyway
        setIsCameraOpen(true);
        setIsCameraLoading(false);
      }
      
      // Absolute fallback - force camera to show after 2 seconds regardless
      setTimeout(() => {
        console.log('🚨 Absolute fallback - forcing camera to show');
        setIsCameraOpen(true);
        setIsCameraLoading(false);
        
        // Try direct DOM attachment in fallback
        const videoElement = document.querySelector('video[data-camera="true"]');
        if (videoElement && stream) {
          console.log('🔄 Fallback: Using direct DOM approach for video element');
          videoElement.srcObject = stream;
          videoElement.play().then(() => {
            console.log('✅ Fallback: Direct DOM video playing successfully!');
          }).catch(error => {
            console.error('❌ Fallback: Direct DOM video play failed:', error);
          });
        }
      }, 2000);
      
    } catch (error: any) {
      console.error('Error accessing camera:', error);
      setIsCameraLoading(false);
      
      // Provide specific error messages
      if (error.name === 'NotAllowedError') {
        alert(ct('camera.permission_denied', 'Camera permission denied. Please allow camera access in your browser settings and try again.'));
      } else if (error.name === 'NotFoundError') {
        alert(ct('camera.permission_failed', 'No camera found on this device. Please try uploading an image instead.'));
      } else if (error.name === 'NotReadableError') {
        alert(ct('camera.permission_failed', 'Camera is already in use by another application. Please close other camera apps and try again.'));
      } else {
        alert(ct('camera.permission_failed', 'Unable to access camera. Please try uploading an image instead.'));
      }
    }
  }, [ct]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  }, []);

  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        setCapturedImage(imageData);
        stopCamera();
      }
    }
  }, [stopCamera]);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setCapturedImage(result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const analyzeImage = useCallback(async (imageData: string) => {
    setIsLoading(true);
    setResult(null);

    try {
      if (!supabase) {
        throw new Error('Authentication not available');
      }
      
      const { data: { session } } = await supabase.auth.getSession();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }

      // Remove data URL prefix to get base64 string
      const base64Image = imageData.split(',')[1];

      const response = await fetch('/api/camera/analyze', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          image: base64Image,
          language: language
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || 'Failed to analyze image');
      }

      const analysisResult = await response.json();
      setResult(analysisResult);
    } catch (error) {
      console.error('Error analyzing image:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to analyze image. Please try again.';
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetCapture = useCallback(() => {
    setCapturedImage(null);
    setResult(null);
    stopCamera();
  }, [stopCamera]);

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Camera className="w-6 h-6" />
            {ct('camera.object_recognition', 'Object Recognition')}
          </h2>
          <p className="text-blue-100 text-sm mt-1">
            {ct('camera.description', 'Take a photo to discover details about famous artworks, buildings, and sculptures')}
          </p>
        </div>

        {/* Camera/Upload Section */}
        {!capturedImage && !isCameraOpen && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={startCamera}
                disabled={isCameraLoading}
                className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-blue-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCameraLoading ? (
                  <Loader2 className="w-12 h-12 text-blue-500 mb-3 animate-spin" />
                ) : (
                  <Camera className="w-12 h-12 text-blue-500 mb-3" />
                )}
                <span className="text-lg font-medium text-gray-700">
                  {isCameraLoading ? ct('camera.starting_camera', 'Starting Camera...') : ct('camera.take_photo', 'Take Photo')}
                </span>
                <span className="text-sm text-gray-500 mt-1">
                  {isCameraLoading ? ct('camera.please_wait', 'Please wait...') : ct('camera.use_device_camera', 'Use device camera')}
                </span>
              </button>

              <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-green-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-green-500 mb-3" />
                <span className="text-lg font-medium text-gray-700">
                  {ct('camera.upload_photo', 'Upload Photo')}
                </span>
                <span className="text-sm text-gray-500 mt-1">
                  {ct('camera.choose_from_gallery', 'Choose from gallery')}
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        )}

        {/* Camera Loading */}
        {isCameraLoading && (
          <div className="p-6 flex flex-col items-center justify-center">
            <Loader2 className="w-16 h-16 text-blue-500 animate-spin mb-4" />
            <p className="text-gray-600 text-center">
              {ct('camera.initializing', 'Initializing camera...')}
            </p>
            <p className="text-gray-500 text-sm text-center mt-2">
              {ct('camera.grant_permission', 'Please grant camera permission when prompted')}
            </p>
          </div>
        )}

        {/* Camera View */}
        {isCameraOpen && (
          <div className="relative bg-black rounded-lg overflow-hidden" style={{ minHeight: '320px' }}>
            {isCameraLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-75 z-10">
                <div className="text-white text-center">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                  <p>{ct('camera.initializing', 'Initializing camera...')}</p>
                </div>
              </div>
            )}
            <video
              ref={videoRef}
              data-camera="true"
              autoPlay
              playsInline
              muted
              controls={false}
              className="w-full h-80 object-cover"
              style={{ 
                display: 'block !important',
                visibility: 'visible',
                minHeight: '320px',
                maxHeight: '320px',
                backgroundColor: '#000000',
                border: '2px solid #3B82F6'
              }}
              onLoadedMetadata={(e) => {
                console.log('Video metadata loaded in video element');
                const video = e.target as HTMLVideoElement;
                console.log('Video dimensions:', video.videoWidth, 'x', video.videoHeight);
                console.log('Video readyState:', video.readyState);
                console.log('Video srcObject:', !!video.srcObject);
              }}
              onPlay={() => {
                console.log('Video started playing in video element');
                setIsCameraLoading(false);
              }}
              onError={(e) => {
                console.error('Video error:', e);
                setIsCameraLoading(false);
              }}
              onCanPlay={() => {
                console.log('Video can play');
                setIsCameraLoading(false);
              }}
              onLoadStart={() => console.log('Video load start')}
              onLoadedData={() => console.log('Video loaded data')}
            />
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
              <button
                onClick={capturePhoto}
                className="bg-white text-blue-600 px-6 py-3 rounded-full font-medium shadow-lg hover:bg-gray-50 transition-colors"
              >
                {ct('camera.capture', 'Capture')}
              </button>
              <button
                onClick={stopCamera}
                className="bg-red-500 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:bg-red-600 transition-colors"
              >
                {ct('camera.cancel', 'Cancel')}
              </button>
            </div>
            
            {/* Debug overlay */}
            <div className="absolute top-2 left-2 bg-black bg-opacity-75 text-white text-xs p-2 rounded">
              <div>Camera: {isCameraOpen ? 'Open' : 'Closed'}</div>
              <div>Loading: {isCameraLoading ? 'Yes' : 'No'}</div>
              <div>Video: {videoRef.current?.readyState || 'No ref'}</div>
              <div>Stream: {streamRef.current ? 'Connected' : 'None'}</div>
            </div>
          </div>
        )}

        {/* Captured Image */}
        {capturedImage && (
          <div className="p-4">
            <div className="relative">
              <img
                src={capturedImage}
                alt={t('Captured') || 'Captured'}
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
              <button
                onClick={resetCapture}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => analyzeImage(capturedImage)}
                disabled={isLoading}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {ct('camera.analyzing', 'Analyzing...')}
                  </>
                ) : (
                  <>
                    <Info className="w-4 h-4" />
                    {ct('camera.analyze_image', 'Analyze Image')}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Analysis Result */}
        {result && (
          <div className="p-6 border-t bg-gray-50">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {result.objectName}
            </h3>

            <div className="bg-white rounded-lg p-4 mb-4">
              <p className="text-gray-700 leading-relaxed">
                {result.description}
              </p>
            </div>

            {result.isHistorical && (
              <div className="space-y-4">
                {result.creator && (
                  <div className="bg-white rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-gray-800">
                        {ct('camera.creator', 'Creator')}
                      </span>
                    </div>
                    <p className="text-gray-700">{result.creator}</p>
                  </div>
                )}

                {result.creationDate && (
                  <div className="bg-white rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-gray-800">
                        {ct('camera.creation_date', 'Creation Date')}
                      </span>
                    </div>
                    <p className="text-gray-700">{result.creationDate}</p>
                  </div>
                )}

                {result.location && (
                  <div className="bg-white rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-5 h-5 text-red-600" />
                      <span className="font-semibold text-gray-800">
                        {ct('camera.location', 'Location')}
                      </span>
                    </div>
                    <p className="text-gray-700">{result.location}</p>
                  </div>
                )}

                {result.historicalSignificance && (
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {ct('camera.historical_significance', 'Historical Significance')}
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {result.historicalSignificance}
                    </p>
                  </div>
                )}

                {result.culturalContext && (
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {ct('camera.cultural_context', 'Cultural Context')}
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      {result.culturalContext}
                    </p>
                  </div>
                )}

                {result.additionalFacts && result.additionalFacts.length > 0 && (
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-3">
                      {ct('camera.additional_facts', 'Additional Facts')}
                    </h4>
                    <ul className="space-y-2">
                      {result.additionalFacts.map((fact, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-700">{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Hidden canvas for image capture */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
};