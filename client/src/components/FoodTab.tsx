import GoogleMapsRestaurantFinder from "@/components/GoogleMapsRestaurantFinder";

export default function FoodTab() {
  return (
    <div className="px-4">
      <GoogleMapsRestaurantFinder destinationName="Vietnam" />
    </div>
  );
}