import { useState } from 'react';
import {
  Users, Search, Filter, MoreHorizontal, Eye, Ban, CheckCircle, Mail,
  Download, ArrowUpDown, UserCheck, UserX, Shield,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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

type UserStatus = 'Active' | 'Blocked' | 'Inactive';

interface DummyUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: UserStatus;
  walletBalance: number;
  totalCalls: number;
  totalOrders: number;
  registeredAt: string;
  lastActive: string;
  avatar: string;
}

const dummyUsers: DummyUser[] = [
  { id: 'USR001', name: 'Amit Verma', email: 'amit.verma@gmail.com', phone: '+91 98765 43210', status: 'Active', walletBalance: 2500, totalCalls: 24, totalOrders: 8, registeredAt: '2025-08-15', lastActive: '2 hours ago', avatar: 'AV' },
  { id: 'USR002', name: 'Priya Sharma', email: 'priya.sharma@gmail.com', phone: '+91 87654 32109', status: 'Active', walletBalance: 5800, totalCalls: 42, totalOrders: 15, registeredAt: '2025-06-02', lastActive: '30 min ago', avatar: 'PS' },
  { id: 'USR003', name: 'Rahul Gupta', email: 'rahul.g@yahoo.com', phone: '+91 76543 21098', status: 'Blocked', walletBalance: 0, totalCalls: 3, totalOrders: 1, registeredAt: '2025-11-20', lastActive: '15 days ago', avatar: 'RG' },
  { id: 'USR004', name: 'Sneha Patel', email: 'sneha.p@outlook.com', phone: '+91 65432 10987', status: 'Active', walletBalance: 1200, totalCalls: 18, totalOrders: 5, registeredAt: '2025-09-10', lastActive: '1 hour ago', avatar: 'SP' },
  { id: 'USR005', name: 'Vikram Singh', email: 'vikram.singh@gmail.com', phone: '+91 54321 09876', status: 'Inactive', walletBalance: 300, totalCalls: 6, totalOrders: 2, registeredAt: '2025-07-25', lastActive: '30 days ago', avatar: 'VS' },
  { id: 'USR006', name: 'Ananya Roy', email: 'ananya.r@gmail.com', phone: '+91 43210 98765', status: 'Active', walletBalance: 8200, totalCalls: 67, totalOrders: 22, registeredAt: '2025-04-12', lastActive: '5 min ago', avatar: 'AR' },
  { id: 'USR007', name: 'Karan Joshi', email: 'karan.j@hotmail.com', phone: '+91 32109 87654', status: 'Active', walletBalance: 4100, totalCalls: 31, totalOrders: 12, registeredAt: '2025-05-18', lastActive: '45 min ago', avatar: 'KJ' },
  { id: 'USR008', name: 'Divya Iyer', email: 'divya.iyer@gmail.com', phone: '+91 21098 76543', status: 'Blocked', walletBalance: 600, totalCalls: 8, totalOrders: 0, registeredAt: '2025-10-05', lastActive: '7 days ago', avatar: 'DI' },
  { id: 'USR009', name: 'Arjun Nair', email: 'arjun.nair@yahoo.com', phone: '+91 10987 65432', status: 'Active', walletBalance: 1900, totalCalls: 15, totalOrders: 7, registeredAt: '2025-08-28', lastActive: '3 hours ago', avatar: 'AN' },
  { id: 'USR010', name: 'Meera Reddy', email: 'meera.r@gmail.com', phone: '+91 09876 54321', status: 'Active', walletBalance: 3700, totalCalls: 28, totalOrders: 10, registeredAt: '2025-07-14', lastActive: '20 min ago', avatar: 'MR' },
];

const statusColors: Record<UserStatus, string> = {
  Active: 'bg-green-500/10 text-green-600',
  Blocked: 'bg-red-500/10 text-red-600',
  Inactive: 'bg-gray-500/10 text-gray-600',
};

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedUser, setSelectedUser] = useState<DummyUser | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);

  const filteredUsers = dummyUsers.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'all') return matchSearch;
    return matchSearch && u.status.toLowerCase() === activeTab;
  });

  const counts = {
    all: dummyUsers.length,
    active: dummyUsers.filter((u) => u.status === 'Active').length,
    blocked: dummyUsers.filter((u) => u.status === 'Blocked').length,
    inactive: dummyUsers.filter((u) => u.status === 'Inactive').length,
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">User Management</h1>
          <p className="text-muted-foreground">Manage all registered users on the platform</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Export CSV</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10"><Users className="w-5 h-5 text-blue-500" /></div>
            <div><p className="text-2xl font-bold">{counts.all}</p><p className="text-xs text-muted-foreground">Total Users</p></div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/10"><UserCheck className="w-5 h-5 text-green-500" /></div>
            <div><p className="text-2xl font-bold">{counts.active}</p><p className="text-xs text-muted-foreground">Active</p></div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-500/10"><UserX className="w-5 h-5 text-red-500" /></div>
            <div><p className="text-2xl font-bold">{counts.blocked}</p><p className="text-xs text-muted-foreground">Blocked</p></div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gray-500/10"><Shield className="w-5 h-5 text-gray-500" /></div>
            <div><p className="text-2xl font-bold">{counts.inactive}</p><p className="text-xs text-muted-foreground">Inactive</p></div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search users by name or email..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline" size="sm"><Filter className="w-4 h-4 mr-2" />Filters</Button>
      </div>

      {/* Tabs + Table */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="active">Active ({counts.active})</TabsTrigger>
          <TabsTrigger value="blocked">Blocked ({counts.blocked})</TabsTrigger>
          <TabsTrigger value="inactive">Inactive ({counts.inactive})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">User</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Contact</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">
                        <span className="flex items-center gap-1">Status <ArrowUpDown className="w-3 h-3" /></span>
                      </th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Wallet</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Calls</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Orders</th>
                      <th className="text-left p-3 text-xs font-medium text-muted-foreground">Last Active</th>
                      <th className="text-right p-3 text-xs font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{user.avatar}</div>
                            <div>
                              <p className="text-sm font-medium">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <p className="text-sm">{user.email}</p>
                          <p className="text-xs text-muted-foreground">{user.phone}</p>
                        </td>
                        <td className="p-3">
                          <Badge className={`${statusColors[user.status]} border-0`}>{user.status}</Badge>
                        </td>
                        <td className="p-3 text-sm font-medium">₹{user.walletBalance.toLocaleString()}</td>
                        <td className="p-3 text-sm">{user.totalCalls}</td>
                        <td className="p-3 text-sm">{user.totalOrders}</td>
                        <td className="p-3 text-xs text-muted-foreground">{user.lastActive}</td>
                        <td className="p-3 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => { setSelectedUser(user); setShowDetailDialog(true); }}>
                                <Eye className="w-4 h-4 mr-2" />View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem><Mail className="w-4 h-4 mr-2" />Send Email</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {user.status === 'Blocked' ? (
                                <DropdownMenuItem className="text-green-600"><CheckCircle className="w-4 h-4 mr-2" />Unblock User</DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem className="text-destructive"><Ban className="w-4 h-4 mr-2" />Block User</DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredUsers.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">No users found matching your criteria.</div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* User Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
            <DialogDescription>Full profile for {selectedUser?.name}</DialogDescription>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">{selectedUser.avatar}</div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedUser.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                  <Badge className={`mt-1 ${statusColors[selectedUser.status]} border-0`}>{selectedUser.status}</Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium">{selectedUser.phone}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Wallet Balance</p>
                  <p className="text-sm font-medium">₹{selectedUser.walletBalance.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Total Calls</p>
                  <p className="text-sm font-medium">{selectedUser.totalCalls}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Total Orders</p>
                  <p className="text-sm font-medium">{selectedUser.totalOrders}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Registered</p>
                  <p className="text-sm font-medium">{selectedUser.registeredAt}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">Last Active</p>
                  <p className="text-sm font-medium">{selectedUser.lastActive}</p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowDetailDialog(false)}>Close</Button>
                {selectedUser.status === 'Blocked' ? (
                  <Button variant="default">Unblock User</Button>
                ) : (
                  <Button variant="destructive">Block User</Button>
                )}
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
