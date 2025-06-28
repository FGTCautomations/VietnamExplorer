import horizontalLogo from "@assets/horizontal_1_1751096550001.png";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-6 mt-8">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="flex justify-center mb-3">
          <img 
            src={horizontalLogo} 
            alt="Leo Loves Travel" 
            className="h-10 w-auto object-contain"
          />
        </div>
        <p className="text-xs text-gray-600">
          © 2025 Leo Loves Travel — All rights reserved.
        </p>
      </div>
    </footer>
  );
}