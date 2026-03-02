import { useState } from 'react';
import {
  Store, Search, MoreHorizontal, Eye, Ban, CheckCircle, Download,
  XCircle, Clock, FileCheck, Package,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';

type SellerStatus = 'Approved' | 'Pending' | 'Rejected' | 'Deactivated';

interface DummySeller {
  id: string;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  status: SellerStatus;
  kycStatus: string;
  businessType: string;
  gstNumber: string;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  rating: number;
  registeredAt: string;
  avatar: string;
}

const dummySellers: DummySeller[] = [
  { id: 'SEL001', businessName: 'Divine Gems Store', ownerName: 'Rajesh Kumar', email: 'rajesh@divinegems.com', phone: '+91 98765 10001', status: 'Approved', kycStatus: 'Verified', businessType: 'Gemstones', gstNumber: '22AAAAA0000A1Z5', totalProducts: 48, totalOrders: 342, totalRevenue: 856000, rating: 4.6, registeredAt: '2025-05-10', avatar: 'DG' },
  { id: 'SEL002', businessName: 'Sacred Rudraksha', ownerName: 'Suresh Patel', email: 'suresh@rudraksha.com', phone: '+91 98765 10002', status: 'Approved', kycStatus: 'Verified', businessType: 'Rudraksha', gstNumber: '27BBBBB0000B2Y4', totalProducts: 35, totalOrders: 215, totalRevenue: 542000, rating: 4.8, registeredAt: '2025-06-20', avatar: 'SR' },
  { id: 'SEL003', businessName: 'Crystal Palace', ownerName: 'Anita Singh', email: 'anita@crystalpalace.com', phone: '+91 98765 10003', status: 'Pending', kycStatus: 'Under Review', businessType: 'Crystals', gstNumber: '09CCCCC0000C3X3', totalProducts: 0, totalOrders: 0, totalRevenue: 0, rating: 0, registeredAt: '2026-02-15', avatar: 'CP' },
  { id: 'SEL004', businessName: 'Yantra World', ownerName: 'Mohan Joshi', email: 'mohan@yantra.com', phone: '+91 98765 10004', status: 'Approved', kycStatus: 'Verified', businessType: 'Yantras', gstNumber: '33DDDDD0000D4W2', totalProducts: 22, totalOrders: 156, totalRevenue: 380000, rating: 4.5, registeredAt: '2025-07-15', avatar: 'YW' },
  { id: 'SEL005', businessName: 'Astro Books Hub', ownerName: 'Deepa Reddy', email: 'deepa@astrobooks.com', phone: '+91 98765 10005', status: 'Rejected', kycStatus: 'Failed', businessType: 'Books', gstNumber: '36EEEEE0000E5V1', totalProducts: 0, totalOrders: 0, totalRevenue: 0, rating: 0, registeredAt: '2026-01-20', avatar: 'AB' },
  { id: 'SEL006', businessName: 'Puja Essentials', ownerName: 'Vivek Sharma', email: 'vivek@puja.com', phone: '+91 98765 10006', status: 'Approved', kycStatus: 'Verified', businessType: 'Puja Items', gstNumber: '07FFFFF0000F6U0', totalProducts: 65, totalOrders: 428, totalRevenue: 620000, rating: 4.3, registeredAt: '2025-04-05', avatar: 'PE' },
  { id: 'SEL007', businessName: 'Vedic Incense Co.', ownerName: 'Lakshmi Nair', email: 'lakshmi@vedic.com', phone: '+91 98765 10007', status: 'Deactivated', kycStatus: 'Verified', businessType: 'Incense', gstNumber: '32GGGGG0000G7T9', totalProducts: 18, totalOrders: 89, totalRevenue: 120000, rating: 3.9, registeredAt: '2025-08-12', avatar: 'VI' },
  { id: 'SEL008', businessName: 'Mantra Mala Store', ownerName: 'Pradeep Gupta', email: 'pradeep@mala.com', phone: '+91 98765 10008', status: 'Pending', kycStatus: 'Documents Submitted', businessType: 'Prayer Beads', gstNumber: '24HHHHH0000H8S8', totalProducts: 0, totalOrders: 0, totalRevenue: 0, rating: 0, registeredAt: '2026-02-22', avatar: 'MM' },
];

const statusColors: Record<SellerStatus, string> = {
  Approved: 'bg-green-500/10 text-green-600',
  Pending: 'bg-amber-500/10 text-amber-600',
  Rejected: 'bg-red-500/10 text-red-600',
  Deactivated: 'bg-gray-500/10 text-gray-600',
};

export default function AdminSellersPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedSeller, setSelectedSeller] = useState<DummySeller | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const filteredList = dummySellers.filter((s) => {
    const matchSearch = s.businessName.toLowerCase().includes(search.toLowerCase()) || s.ownerName.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && s.status.toLowerCase() === activeTab;
  });

  const counts = {
    all: dummySellers.length,
    approved: dummySellers.filter((s) => s.status === 'Approved').length,
    pending: dummySellers.filter((s) => s.status === 'Pending').length,
    rejected: dummySellers.filter((s) => s.status === 'Rejected').length,
    deactivated: dummySellers.filter((s) => s.status === 'Deactivated').length,
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Seller Management</h1>
          <p className="text-muted-foreground">Approve, reject and manage platform sellers</p>
        </div>
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Export</Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Sellers', count: counts.all, icon: <Store className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Approved', count: counts.approved, icon: <CheckCircle className="w-5 h-5 text-green-500" />, bg: 'bg-green-500/10' },
          { label: 'Pending KYC', count: counts.pending, icon: <Clock className="w-5 h-5 text-amber-500" />, bg: 'bg-amber-500/10' },
          { label: 'Rejected', count: counts.rejected, icon: <XCircle className="w-5 h-5 text-red-500" />, bg: 'bg-red-500/10' },
        ].map((s) => (
          <Card key={s.label} className="border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`p-2 rounded-lg ${s.bg}`}>{s.icon}</div>
              <div><p className="text-xl font-bold">{s.count}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search sellers..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({counts.approved})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({counts.pending})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({counts.rejected})</TabsTrigger>
          <TabsTrigger value="deactivated">Deactivated ({counts.deactivated})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Seller</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Type</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Status</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">KYC</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Products</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Orders</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Revenue</th>
                      <th className="text-right p-3 text-xs font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((seller) => (
                      <tr key={seller.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center text-xs font-bold text-green-600">{seller.avatar}</div>
                            <div>
                              <p className="text-sm font-medium">{seller.businessName}</p>
                              <p className="text-xs text-muted-foreground">{seller.ownerName}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3"><Badge variant="outline" className="text-[10px]">{seller.businessType}</Badge></td>
                        <td className="p-3"><Badge className={`${statusColors[seller.status]} border-0`}>{seller.status}</Badge></td>
                        <td className="p-3"><span className="text-xs">{seller.kycStatus}</span></td>
                        <td className="p-3 text-sm">{seller.totalProducts}</td>
                        <td className="p-3 text-sm">{seller.totalOrders}</td>
                        <td className="p-3 text-sm font-medium">₹{seller.totalRevenue.toLocaleString()}</td>
                        <td className="p-3 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => { setSelectedSeller(seller); setShowDetailDialog(true); }}>
                                <Eye className="w-4 h-4 mr-2" />View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem><FileCheck className="w-4 h-4 mr-2" />View KYC</DropdownMenuItem>
                              <DropdownMenuItem><Package className="w-4 h-4 mr-2" />View Products</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {seller.status === 'Pending' && (
                                <>
                                  <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Approve</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Reject</DropdownMenuItem>
                                </>
                              )}
                              {seller.status === 'Approved' && (
                                <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Deactivate</DropdownMenuItem>
                              )}
                              {seller.status === 'Rejected' && (
                                <DropdownMenuItem className="text-amber-600"><Clock className="w-4 h-4 mr-2" />Revert to Pending</DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredList.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">No sellers found.</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Seller Details</DialogTitle>
            <DialogDescription>{selectedSeller?.businessName}</DialogDescription>
          </DialogHeader>
          {selectedSeller && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center text-lg font-bold text-green-600">{selectedSeller.avatar}</div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedSeller.businessName}</h3>
                  <p className="text-sm text-muted-foreground">Owner: {selectedSeller.ownerName}</p>
                  <div className="flex gap-2 mt-1">
                    <Badge className={`${statusColors[selectedSeller.status]} border-0`}>{selectedSeller.status}</Badge>
                    <Badge variant="outline" className="text-[10px]">{selectedSeller.kycStatus}</Badge>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Email', value: selectedSeller.email },
                  { label: 'Phone', value: selectedSeller.phone },
                  { label: 'Business Type', value: selectedSeller.businessType },
                  { label: 'GST Number', value: selectedSeller.gstNumber },
                  { label: 'Total Products', value: selectedSeller.totalProducts.toString() },
                  { label: 'Total Orders', value: selectedSeller.totalOrders.toString() },
                  { label: 'Total Revenue', value: `₹${selectedSeller.totalRevenue.toLocaleString()}` },
                  { label: 'Rating', value: selectedSeller.rating > 0 ? `⭐ ${selectedSeller.rating}` : 'N/A' },
                ].map((item) => (
                  <div key={item.label} className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowDetailDialog(false)}>Close</Button>
                {selectedSeller.status === 'Pending' && <Button>Approve Seller</Button>}
                {selectedSeller.status === 'Approved' && <Button variant="destructive">Deactivate</Button>}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
