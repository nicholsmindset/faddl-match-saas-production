import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PaymentMethodManager = ({ 
  paymentMethods = [], 
  onAddPaymentMethod,
  onUpdatePaymentMethod,
  onDeletePaymentMethod,
  onSetDefault,
  className = "" 
}) => {
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [cardForm, setCardForm] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvc: '',
    cardholderName: '',
    billingAddress: {
      line1: '',
      line2: '',
      city: '',
      postalCode: '',
      country: 'SG'
    }
  });

  const mockPaymentMethods = [
    {
      id: 'pm_001',
      type: 'card',
      brand: 'visa',
      last4: '4242',
      expiryMonth: 12,
      expiryYear: 2025,
      isDefault: true,
      billingAddress: {
        line1: '123 Orchard Road',
        city: 'Singapore',
        postalCode: '238858',
        country: 'SG'
      }
    },
    {
      id: 'pm_002',
      type: 'card',
      brand: 'mastercard',
      last4: '5555',
      expiryMonth: 8,
      expiryYear: 2026,
      isDefault: false,
      billingAddress: {
        line1: '456 Marina Bay',
        city: 'Singapore',
        postalCode: '018956',
        country: 'SG'
      }
    }
  ];

  const allPaymentMethods = paymentMethods?.length > 0 ? paymentMethods : mockPaymentMethods;

  const brandIcons = {
    visa: 'CreditCard',
    mastercard: 'CreditCard',
    amex: 'CreditCard',
    discover: 'CreditCard'
  };

  const handleInputChange = (field, value) => {
    if (field?.includes('.')) {
      const [parent, child] = field?.split('.');
      setCardForm(prev => ({
        ...prev,
        [parent]: {
          ...prev?.[parent],
          [child]: value
        }
      }));
    } else {
      setCardForm(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleAddCard = () => {
    // Simulate adding card
    onAddPaymentMethod?.(cardForm);
    setIsAddingCard(false);
    setCardForm({
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvc: '',
      cardholderName: '',
      billingAddress: {
        line1: '',
        line2: '',
        city: '',
        postalCode: '',
        country: 'SG'
      }
    });
  };

  const handleSetDefault = (paymentMethodId) => {
    onSetDefault?.(paymentMethodId);
  };

  const handleDeleteCard = (paymentMethodId) => {
    onDeletePaymentMethod?.(paymentMethodId);
  };

  const formatExpiryDate = (month, year) => {
    return `${month?.toString()?.padStart(2, '0')}/${year?.toString()?.slice(-2)}`;
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Payment Methods</h3>
        <Button
          variant="outline"
          onClick={() => setIsAddingCard(true)}
          iconName="Plus"
          iconPosition="left"
          size="sm"
        >
          Add Card
        </Button>
      </div>
      <div className="space-y-4">
        {allPaymentMethods?.map((method) => (
          <div 
            key={method?.id}
            className="flex items-center justify-between p-4 border border-border rounded-lg"
          >
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-muted rounded-lg">
                <Icon 
                  name={brandIcons?.[method?.brand] || 'CreditCard'} 
                  size={20} 
                  className="text-muted-foreground" 
                />
              </div>
              
              <div>
                <div className="flex items-center space-x-2">
                  <p className="font-medium text-foreground">
                    {method?.brand?.charAt(0)?.toUpperCase() + method?.brand?.slice(1)} •••• {method?.last4}
                  </p>
                  {method?.isDefault && (
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Expires {formatExpiryDate(method?.expiryMonth, method?.expiryYear)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {method?.billingAddress?.line1}, {method?.billingAddress?.city} {method?.billingAddress?.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {!method?.isDefault && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSetDefault(method?.id)}
                >
                  Set Default
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteCard(method?.id)}
                iconName="Trash2"
                iconSize={14}
                className="text-error hover:text-error-foreground hover:bg-error"
              >
              </Button>
            </div>
          </div>
        ))}
      </div>
      {isAddingCard && (
        <div className="mt-6 p-6 border border-border rounded-lg bg-muted/20">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-foreground">Add New Card</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAddingCard(false)}
              iconName="X"
              iconSize={16}
            >
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Input
                label="Cardholder Name"
                type="text"
                placeholder="John Doe"
                value={cardForm?.cardholderName}
                onChange={(e) => handleInputChange('cardholderName', e?.target?.value)}
                required
              />
            </div>

            <div className="md:col-span-2">
              <Input
                label="Card Number"
                type="text"
                placeholder="1234 5678 9012 3456"
                value={cardForm?.cardNumber}
                onChange={(e) => handleInputChange('cardNumber', e?.target?.value)}
                required
              />
            </div>

            <div>
              <Input
                label="Expiry Month"
                type="text"
                placeholder="MM"
                value={cardForm?.expiryMonth}
                onChange={(e) => handleInputChange('expiryMonth', e?.target?.value)}
                required
              />
            </div>

            <div>
              <Input
                label="Expiry Year"
                type="text"
                placeholder="YYYY"
                value={cardForm?.expiryYear}
                onChange={(e) => handleInputChange('expiryYear', e?.target?.value)}
                required
              />
            </div>

            <div className="md:col-span-2">
              <Input
                label="CVC"
                type="text"
                placeholder="123"
                value={cardForm?.cvc}
                onChange={(e) => handleInputChange('cvc', e?.target?.value)}
                required
              />
            </div>

            <div className="md:col-span-2">
              <h5 className="font-medium text-foreground mb-3">Billing Address</h5>
            </div>

            <div className="md:col-span-2">
              <Input
                label="Address Line 1"
                type="text"
                placeholder="123 Orchard Road"
                value={cardForm?.billingAddress?.line1}
                onChange={(e) => handleInputChange('billingAddress.line1', e?.target?.value)}
                required
              />
            </div>

            <div className="md:col-span-2">
              <Input
                label="Address Line 2 (Optional)"
                type="text"
                placeholder="Unit #12-34"
                value={cardForm?.billingAddress?.line2}
                onChange={(e) => handleInputChange('billingAddress.line2', e?.target?.value)}
              />
            </div>

            <div>
              <Input
                label="City"
                type="text"
                placeholder="Singapore"
                value={cardForm?.billingAddress?.city}
                onChange={(e) => handleInputChange('billingAddress.city', e?.target?.value)}
                required
              />
            </div>

            <div>
              <Input
                label="Postal Code"
                type="text"
                placeholder="238858"
                value={cardForm?.billingAddress?.postalCode}
                onChange={(e) => handleInputChange('billingAddress.postalCode', e?.target?.value)}
                required
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <Button
              variant="outline"
              onClick={() => setIsAddingCard(false)}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleAddCard}
              iconName="Plus"
              iconPosition="left"
            >
              Add Card
            </Button>
          </div>
        </div>
      )}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Shield" size={16} className="text-primary mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">
              <strong>Secure Payment Processing:</strong> Your payment information is encrypted and processed securely through Stripe. 
              We are PCI DSS compliant and never store your full card details on our servers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodManager;