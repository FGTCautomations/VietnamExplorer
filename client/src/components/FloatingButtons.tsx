import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, Map, RefreshCw } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function FloatingButtons() {
  const [showCurrencyConverter, setShowCurrencyConverter] = useState(false);
  const [usdAmount, setUsdAmount] = useState("10");

  // Fetch currency conversion
  const { data: conversionData, isLoading: isConverting } = useQuery({
    queryKey: ["/api/currency/convert", { amount: usdAmount, from: "USD", to: "VND" }],
    enabled: !!usdAmount && !isNaN(parseFloat(usdAmount)),
    retry: false,
  });

  const handleMapsClick = () => {
    // Open Google Maps with Vietnam location
    const mapsUrl = "https://www.google.com/maps/place/Vietnam";
    window.open(mapsUrl, "_blank");
  };

  const formatVnd = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount);
  };

  return (
    <>
      {/* Currency Converter */}
      <div className="fixed bottom-20 right-4 z-40">
        <Button
          onClick={() => setShowCurrencyConverter(!showCurrencyConverter)}
          className="bg-primary hover:bg-blue-600 text-white w-12 h-12 rounded-full shadow-lg"
        >
          <DollarSign className="w-5 h-5" />
        </Button>

        {showCurrencyConverter && (
          <Card className="absolute bottom-14 right-0 w-64 shadow-lg border border-gray-200">
            <CardContent className="p-4">
              <h4 className="font-semibold text-darkText mb-3 flex items-center">
                <DollarSign className="w-4 h-4 mr-1" />
                Currency Converter
              </h4>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="usd-amount" className="text-xs text-gray-600 block mb-1">
                    Amount (USD)
                  </Label>
                  <Input
                    id="usd-amount"
                    type="number"
                    value={usdAmount}
                    onChange={(e) => setUsdAmount(e.target.value)}
                    className="text-sm"
                    placeholder="0.00"
                  />
                </div>
                <div className="text-center text-gray-400">
                  <RefreshCw className="w-4 h-4 mx-auto" />
                </div>
                <div>
                  <Label className="text-xs text-gray-600 block mb-1">
                    Vietnamese Dong (VND)
                  </Label>
                  <Input
                    type="text"
                    value={
                      isConverting
                        ? "Converting..."
                        : conversionData
                        ? formatVnd(conversionData.convertedAmount)
                        : "0"
                    }
                    readOnly
                    className="text-sm bg-gray-50"
                  />
                </div>
                {conversionData && (
                  <p className="text-xs text-gray-500 text-center">
                    Rate: 1 USD = {formatVnd(conversionData.rate)} VND
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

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
