import { Button } from "@/components/ui/button";
import { Map } from "lucide-react";

export default function FloatingButtons() {

  

  const handleMapsClick = () => {
    // Open Google Maps with Vietnam location
    const mapsUrl = "https://www.google.com/maps/place/Vietnam";
    window.open(mapsUrl, "_blank");
  };

  

  return (
    <>
      

      {/* Google Maps Button */}
      <div className="fixed bottom-20 left-4 z-40">
        <Button
          onClick={handleMapsClick}
          className="bg-green-500 hover:bg-green-600 text-white w-12 h-12 rounded-full shadow-lg"
        >
          <Map className="w-5 h-5" />
        </Button>
      </div>
    </>
  );
}
