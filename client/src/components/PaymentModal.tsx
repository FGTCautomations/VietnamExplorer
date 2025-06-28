import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslation } from "@/lib/translations";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPayment: () => void;
}

export default function PaymentModal({ isOpen, onClose, onPayment }: PaymentModalProps) {
  const { t } = useTranslation();
  
  const features = [
    t('payment.complete_guides'),
    t('payment.personalized_itinerary'),
    t('payment.photo_album'),
    t('payment.multi_language'),
    t('payment.seasonal_recommendations'),
    t('payment.premium_guides'),
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-darkText mb-2">{t('payment.unlock_premium')}</h3>
            <p className="text-gray-600 font-normal">{t('payment.lifetime_access')}</p>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Features List */}
          <div>
            <h4 className="font-semibold text-darkText mb-3">{t('payment.premium_features')}</h4>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={onPayment}
              className="w-full bg-primary hover:bg-blue-600 text-white py-3 rounded-xl font-semibold"
            >
              {t('payment.pay_lifetime')}
            </Button>
            <Button
              variant="ghost"
              onClick={onClose}
              className="w-full text-gray-500 text-sm"
            >
              {t('payment.maybe_later')}
            </Button>
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-500">
              {t('payment.secure_payment')}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
