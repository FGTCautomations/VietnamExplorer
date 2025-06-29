import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, AlertCircle, Download, Upload, RefreshCw } from 'lucide-react';
import { useTranslation } from '@/lib/translationSystem';

interface MissingTranslationsResponse {
  language: string;
  missingKeys: string[];
  count: number;
  totalKeys: number;
  existingKeys: number;
}

export default function SupabaseTranslationManager() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedLanguage, setSelectedLanguage] = useState('vi');

  const languages = [
    { code: 'vi', name: 'Vietnamese' },
    { code: 'zh', name: 'Chinese' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' }
  ];

  // Seed translations mutation
  const seedMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/translations/seed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to seed translations');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Success",
        description: `Seeded ${data.totalSeeded} translations to Supabase`,
      });
      queryClient.invalidateQueries({ queryKey: ['missing-translations'] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Check missing translations query
  const { data: missingData, isLoading: isLoadingMissing, refetch: refetchMissing } = useQuery<MissingTranslationsResponse>({
    queryKey: ['missing-translations', selectedLanguage],
    queryFn: async () => {
      const response = await fetch(`/api/translations/missing/${selectedLanguage}`);
      if (!response.ok) {
        throw new Error('Failed to fetch missing translations');
      }
      return response.json();
    },
    enabled: !!selectedLanguage,
  });

  const handleSeedTranslations = () => {
    seedMutation.mutate();
  };

  const handleRefreshMissing = () => {
    refetchMissing();
  };

  const getCompletionPercentage = (data: MissingTranslationsResponse) => {
    if (!data.totalKeys) return 0;
    return Math.round((data.existingKeys / data.totalKeys) * 100);
  };

  const getStatusColor = (count: number) => {
    if (count === 0) return 'bg-green-500';
    if (count < 10) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Supabase Translation Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={handleSeedTranslations}
              disabled={seedMutation.isPending}
              className="flex items-center gap-2"
            >
              {seedMutation.isPending ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {seedMutation.isPending ? 'Seeding...' : 'Seed All Translations to Supabase'}
            </Button>
            
            <Button
              variant="outline"
              onClick={handleRefreshMissing}
              disabled={isLoadingMissing}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isLoadingMissing ? 'animate-spin' : ''}`} />
              Refresh Status
            </Button>
          </div>

          <div className="text-sm text-muted-foreground">
            This will migrate all translation keys from the local translation system to Supabase.
            Existing translations will be updated, and new ones will be created.
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Translation Coverage Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {languages.map((language) => (
              <Card
                key={language.code}
                className={`cursor-pointer transition-colors ${
                  selectedLanguage === language.code 
                    ? 'ring-2 ring-primary' 
                    : 'hover:bg-muted/50'
                }`}
                onClick={() => setSelectedLanguage(language.code)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{language.name}</span>
                    <Badge variant="outline">{language.code.toUpperCase()}</Badge>
                  </div>
                  {selectedLanguage === language.code && missingData && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Completion:</span>
                        <span className="font-medium">{getCompletionPercentage(missingData)}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${getStatusColor(missingData.count)}`}
                          style={{ width: `${getCompletionPercentage(missingData)}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{missingData.existingKeys} / {missingData.totalKeys}</span>
                        {missingData.count > 0 && (
                          <span className="text-red-500">{missingData.count} missing</span>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {missingData && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {missingData.count === 0 ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-yellow-500" />
                  )}
                  {missingData.language.toUpperCase()} Translation Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                {missingData.count === 0 ? (
                  <div className="text-green-600 font-medium">
                    ✓ All translation keys are present for {missingData.language.toUpperCase()}
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-yellow-600 font-medium">
                      ⚠ {missingData.count} missing translation keys for {missingData.language.toUpperCase()}
                    </div>
                    
                    <div className="max-h-64 overflow-y-auto">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {missingData.missingKeys.map((key) => (
                          <Badge key={key} variant="secondary" className="text-xs">
                            {key}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      These keys need to be translated manually in the Supabase database or through the translation management interface.
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}