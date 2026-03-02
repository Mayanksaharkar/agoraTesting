import { useState } from 'react';
import { ShieldCheck, Upload, CheckCircle2, Clock, XCircle, FileText, CreditCard, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

type DocStatus = 'verified' | 'pending' | 'rejected' | 'not_uploaded';

const documents: Array<{ id: string; label: string; status: DocStatus; uploadedAt: string | null; icon: React.ReactNode }> = [
  { id: 'aadhar', label: 'Aadhar Card', status: 'verified', uploadedAt: '2024-03-15', icon: <CreditCard className="w-5 h-5" /> },
  { id: 'pan', label: 'PAN Card', status: 'verified', uploadedAt: '2024-03-15', icon: <FileText className="w-5 h-5" /> },
  { id: 'gst', label: 'GST Certificate', status: 'pending', uploadedAt: '2024-03-16', icon: <FileText className="w-5 h-5" /> },
  { id: 'bank', label: 'Bank Statement', status: 'not_uploaded', uploadedAt: null, icon: <Building2 className="w-5 h-5" /> },
];

const bankDetails = {
  bankName: 'HDFC Bank',
  accountNumber: 'XXXX XXXX 4521',
  ifscCode: 'HDFC0001234',
  accountHolder: 'Rajesh Kumar',
  verified: true,
};

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  verified: { label: 'Verified', color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: <CheckCircle2 className="w-4 h-4 text-green-400" /> },
  pending: { label: 'Under Review', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: <Clock className="w-4 h-4 text-yellow-400" /> },
  rejected: { label: 'Rejected', color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: <XCircle className="w-4 h-4 text-red-400" /> },
  not_uploaded: { label: 'Not Uploaded', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30', icon: <Upload className="w-4 h-4 text-gray-400" /> },
};

export default function SellerKYCPage() {
  const verified = documents.filter((d) => d.status === 'verified').length;
  const total = documents.length;
  const progress = Math.round((verified / total) * 100);

  return (
    <div className="flex-1">
      <header className="border-b border-border glass sticky top-0 z-40">
        <div className="px-6 h-16 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-foreground">KYC Verification</h1>
            <p className="text-xs text-muted-foreground">Complete your KYC to start selling</p>
          </div>
        </div>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Progress Card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-semibold">Verification Progress</h3>
                <p className="text-sm text-muted-foreground">{verified} of {total} documents verified</p>
              </div>
              <Badge variant="outline" className={progress === 100 ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                {progress === 100 ? 'Fully Verified' : 'In Progress'}
              </Badge>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">{progress}% complete</p>
          </CardContent>
        </Card>

        {/* Documents */}
        <div className="grid gap-4">
          {documents.map((doc) => {
            const config = statusConfig[doc.status];
            return (
              <Card key={doc.id}>
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground">
                    {doc.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{doc.label}</h3>
                      <Badge variant="outline" className={config.color}>{config.label}</Badge>
                    </div>
                    {doc.uploadedAt ? (
                      <p className="text-xs text-muted-foreground mt-1">Uploaded on {doc.uploadedAt}</p>
                    ) : (
                      <p className="text-xs text-muted-foreground mt-1">Not yet uploaded</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {config.icon}
                    {doc.status === 'not_uploaded' && (
                      <Button size="sm" className="gold-gradient text-primary-foreground">
                        <Upload className="w-3 h-3 mr-1" />Upload
                      </Button>
                    )}
                    {doc.status === 'rejected' && (
                      <Button size="sm" variant="outline">Re-upload</Button>
                    )}
                    {(doc.status === 'verified' || doc.status === 'pending') && (
                      <Button size="sm" variant="ghost">View</Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bank Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4" />Bank Account Details
              {bankDetails.verified && <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30 ml-2">Verified</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Bank Name</Label>
                <Input value={bankDetails.bankName} disabled />
              </div>
              <div className="space-y-2">
                <Label>Account Number</Label>
                <Input value={bankDetails.accountNumber} disabled />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>IFSC Code</Label>
                <Input value={bankDetails.ifscCode} disabled />
              </div>
              <div className="space-y-2">
                <Label>Account Holder</Label>
                <Input value={bankDetails.accountHolder} disabled />
              </div>
            </div>
            <Button variant="outline" size="sm">Update Bank Details</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
