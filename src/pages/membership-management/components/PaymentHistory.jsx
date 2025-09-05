import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentHistory = ({ 
  transactions = [], 
  onDownloadReceipt,
  className = "" 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const mockTransactions = [
    {
      id: 'txn_001',
      date: new Date('2024-12-05'),
      amount: 23.00,
      currency: 'SGD',
      status: 'succeeded',
      description: 'Premium Membership - Monthly',
      paymentMethod: 'Visa •••• 4242',
      receiptUrl: '#'
    },
    {
      id: 'txn_002',
      date: new Date('2024-11-05'),
      amount: 23.00,
      currency: 'SGD',
      status: 'succeeded',
      description: 'Premium Membership - Monthly',
      paymentMethod: 'Visa •••• 4242',
      receiptUrl: '#'
    },
    {
      id: 'txn_003',
      date: new Date('2024-10-05'),
      amount: 23.00,
      currency: 'SGD',
      status: 'succeeded',
      description: 'Premium Membership - Monthly',
      paymentMethod: 'Visa •••• 4242',
      receiptUrl: '#'
    },
    {
      id: 'txn_004',
      date: new Date('2024-09-05'),
      amount: 23.00,
      currency: 'SGD',
      status: 'failed',
      description: 'Premium Membership - Monthly',
      paymentMethod: 'Visa •••• 4242',
      receiptUrl: null
    }
  ];

  const allTransactions = transactions?.length > 0 ? transactions : mockTransactions;
  const displayedTransactions = isExpanded ? allTransactions : allTransactions?.slice(0, 3);

  const statusConfig = {
    succeeded: {
      color: 'text-success',
      bgColor: 'bg-success/10',
      icon: 'CheckCircle',
      label: 'Paid'
    },
    failed: {
      color: 'text-error',
      bgColor: 'bg-error/10',
      icon: 'XCircle',
      label: 'Failed'
    },
    pending: {
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      icon: 'Clock',
      label: 'Pending'
    },
    refunded: {
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      icon: 'RotateCcw',
      label: 'Refunded'
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-SG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatAmount = (amount, currency) => {
    return new Intl.NumberFormat('en-SG', {
      style: 'currency',
      currency: currency
    })?.format(amount);
  };

  const handleDownloadReceipt = (transaction) => {
    onDownloadReceipt?.(transaction);
  };

  const getTotalPaid = () => {
    return allTransactions?.filter(t => t?.status === 'succeeded')?.reduce((sum, t) => sum + t?.amount, 0);
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Payment History</h3>
          <p className="text-sm text-muted-foreground">
            Total paid: {formatAmount(getTotalPaid(), 'SGD')}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Receipt" size={20} className="text-muted-foreground" />
        </div>
      </div>
      {allTransactions?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="Receipt" size={32} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No payment history available</p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedTransactions?.map((transaction) => {
            const config = statusConfig?.[transaction?.status] || statusConfig?.pending;
            
            return (
              <div 
                key={transaction?.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${config?.bgColor}`}>
                    <Icon name={config?.icon} size={16} className={config?.color} />
                  </div>
                  
                  <div>
                    <p className="font-medium text-foreground">
                      {transaction?.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>{formatDate(transaction?.date)}</span>
                      <span>{transaction?.paymentMethod}</span>
                      <span className={`font-medium ${config?.color}`}>
                        {config?.label}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="font-semibold text-foreground">
                      {formatAmount(transaction?.amount, transaction?.currency)}
                    </p>
                    {transaction?.status === 'succeeded' && (
                      <p className="text-xs text-muted-foreground">
                        GST included
                      </p>
                    )}
                  </div>
                  
                  {transaction?.receiptUrl && transaction?.status === 'succeeded' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadReceipt(transaction)}
                      iconName="Download"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Receipt
                    </Button>
                  )}
                </div>
              </div>
            );
          })}

          {allTransactions?.length > 3 && (
            <div className="text-center pt-4">
              <Button
                variant="ghost"
                onClick={() => setIsExpanded(!isExpanded)}
                iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
                iconPosition="right"
              >
                {isExpanded ? 'Show Less' : `Show ${allTransactions?.length - 3} More`}
              </Button>
            </div>
          )}
        </div>
      )}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-start space-x-2 p-3 bg-muted/50 rounded-lg">
          <Icon name="Info" size={16} className="text-primary mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">
              <strong>Tax Compliance:</strong> All receipts include GST details for Singapore tax purposes. 
              Receipts are available for download within 7 years as per local regulations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;