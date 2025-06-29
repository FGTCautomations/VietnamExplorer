import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useTranslation } from "@/lib/translationSystem";

export default function TravelPeriodSelector() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Fetch existing travel period
  const { data: travelPeriod } = useQuery({
    queryKey: ["/api/travel-period"],
    retry: false,
  });

  // Update travel period mutation
  const updatePeriodMutation = useMutation({
    mutationFn: async (data: { startDate: string; endDate: string }) => {
      await apiRequest("POST", "/api/travel-period", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/travel-period"] });
      toast({
        title: t('travel.period_updated'),
        description: t('travel.dates_saved'),
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to update travel period. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Initialize form with existing data
  useEffect(() => {
    if (travelPeriod && typeof travelPeriod === 'object' && travelPeriod !== null) {
      const period = travelPeriod as any;
      if (period.startDate && period.endDate) {
        setStartDate(period.startDate);
        setEndDate(period.endDate);
      }
    }
  }, [travelPeriod]);

  const handleSave = () => {
    if (!startDate || !endDate) {
      toast({
        title: t('travel.missing_dates_title'),
        description: t('travel.missing_dates_desc'),
        variant: "destructive",
      });
      return;
    }

    if (new Date(startDate) >= new Date(endDate)) {
      toast({
        title: t('travel.invalid_dates_title'),
        description: t('travel.invalid_dates_desc'),
        variant: "destructive",
      });
      return;
    }

    updatePeriodMutation.mutate({ startDate, endDate });
  };

  const getSeasonalMessage = () => {
    if (!startDate) return "Select your travel dates to get personalized recommendations";
    
    const month = new Date(startDate).getMonth() + 1;
    
    if (month >= 3 && month <= 5) {
      return "✨ Perfect time for spring festivals and mild weather!";
    } else if (month >= 6 && month <= 8) {
      return "🌞 Summer season - great for beaches and water activities!";
    } else if (month >= 9 && month <= 11) {
      return "🍂 Autumn weather - ideal for trekking and sightseeing!";
    } else {
      return t('travel.winter_season');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-4">
      {/* Logo above travel period component */}
      <div className="mb-4 flex justify-center">
        <img 
          src="https://wakwpailldteitdgxina.supabase.co/storage/v1/object/public/vietnam-travel-images/logo/stack.png"
          alt="Leo Loves Travel"
          className="w-full max-w-xs h-auto"
        />
      </div>
      
      <Card className="bg-white shadow-sm border border-gray-100 mb-4">
        <CardContent className="p-4">
          <h3 className="font-semibold text-darkText mb-3 flex items-center">
            <Calendar className="text-primary w-5 h-5 mr-2" />
            {t('travel.your_travel_period')}
          </h3>
          
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <Label htmlFor="startDate" className="text-xs text-gray-600 mb-1 block">
                {t('travel.start_date')}
              </Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="text-sm"
              />
            </div>
            <div>
              <Label htmlFor="endDate" className="text-xs text-gray-600 mb-1 block">
                {t('travel.end_date')}
              </Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="text-sm"
              />
            </div>
          </div>

          {(startDate !== (travelPeriod && typeof travelPeriod === 'object' && travelPeriod !== null ? (travelPeriod as any).startDate : '') || 
            endDate !== (travelPeriod && typeof travelPeriod === 'object' && travelPeriod !== null ? (travelPeriod as any).endDate : '')) && (
            <Button 
              onClick={handleSave}
              disabled={updatePeriodMutation.isPending}
              className="w-full mb-3 bg-primary hover:bg-blue-600 text-white text-sm"
            >
              {updatePeriodMutation.isPending ? t('travel.saving_button') : t('travel.save_dates_button')}
            </Button>
          )}
          
          <div className="p-2 bg-blue-50 rounded-lg">
            <p className="text-xs text-blue-700 flex items-center">
              <Sparkles className="w-3 h-3 mr-1" />
              {getSeasonalMessage()}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
