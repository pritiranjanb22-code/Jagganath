"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableFooter } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { 
  Plus, Search, UserPlus, Mail, Phone, Camera, 
  Edit, Trash2, Shield, DollarSign, Calendar, 
  MoreHorizontal, CheckCircle, XCircle, Loader2,
  Send, Key, Eye, EyeOff, Pause, Download
} from "lucide-react";
import { USER_ROLES } from "@/lib/constants";

interface Photographer {
  id: string;
  user: {
    id: string;
    name: string | null;
    email: string;
    avatar: string | null;
    phone: string | null;
    role: string;
  };
  bio: string | null;
  specialties: string[];
  experienceYears: number;
  baseLocation: string;
  hourlyRate: number | null;
  dayRate: number | null;
  isActive: boolean;
  stripeAccountId: string | null;
  totalBookings: number;
  totalRevenue: number;
  createdAt: string;
}

interface TeamManagerProps {
  photographers: Photographer[];
  onInvite: (email: string, role: string) => Promise<void>;
  onUpdate: (id: string, data: Partial<Photographer>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onToggleActive: (id: string, active: boolean) => Promise<void>;
  onConnectStripe: (id: string) => Promise<void>;
  className?: string;
}

export function TeamManager({ 
  photographers, 
  onInvite, 
  onUpdate, 
  onDelete, 
  onToggleActive,
  onConnectStripe,
  className 
}: TeamManagerProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedPhotographer, setSelectedPhotographer] = useState<Photographer | null>(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("PHOTOGRAPHER");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const filteredPhotographers = photographers.filter(p => 
    p.user.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.user.email.toLowerCase().includes(search.toLowerCase()) ||
    p.specialties.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  const handleInvite = async () => {
    if (!inviteEmail.trim()) return;
    setLoading(true);
    try {
      await onInvite(inviteEmail, inviteRole);
      setInviteEmail("");
      setDialogOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!selectedPhotographer) return;
    setLoading(true);
    try {
      await onUpdate(selectedPhotographer.id, selectedPhotographer);
      setEditDialogOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to remove this photographer? This action cannot be undone.")) return;
    setLoading(true);
    try {
      await onDelete(id);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (id: string, active: boolean) => {
    await onToggleActive(id, active);
  };

  const handleConnectStripe = async (id: string) => {
    await onConnectStripe(id);
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Team Management</h2>
          <p className="text-muted-foreground">Manage photographers and studio staff</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => { /* export */ }}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Invite Member
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="inviteEmail">Email Address</Label>
                  <Input 
                    id="inviteEmail"
                    type="email" 
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="photographer@example.com"
                  />
                </div>
                <div>
                  <Label>Role</Label>
                  <Select value={inviteRole} onValueChange={setInviteRole}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PHOTOGRAPHER">Photographer</SelectItem>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleInvite} disabled={loading || !inviteEmail}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
                  Send Invitation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search photographers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Team Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Photographer</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Specialties</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead>Rates</TableHead>
                <TableHead>Stripe</TableHead>
                <TableHead>Stats</TableHead>
                <TableHead className="text-right">Status</TableHead>
                <TableHead className="text-right w-40">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPhotographers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
                    No photographers found
                  </TableCell>
                </TableRow>
              ) : (
                filteredPhotographers.map((photographer) => (
                  <TableRow key={photographer.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={photographer.user.avatar || undefined} />
                          <AvatarFallback>
                            {photographer.user.name?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{photographer.user.name}</p>
                          <p className="text-xs text-muted-foreground">{photographer.user.id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-sm">{photographer.user.email}</p>
                        {photographer.user.phone && (
                          <p className="text-xs text-muted-foreground">{photographer.user.phone}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {photographer.specialties.slice(0, 3).map((s) => (
                          <Badge key={s} variant="secondary" className="text-xs">
                            {s.charAt(0) + s.slice(1).toLowerCase()}
                          </Badge>
                        ))}
                        {photographer.specialties.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{photographer.specialties.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span>{photographer.experienceYears} years</span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm space-y-1">
                        {photographer.hourlyRate && (
                          <span>$${photographer.hourlyRate}/hr</span>
                        )}
                        {photographer.dayRate && (
                          <span className="block">$${photographer.dayRate}/day</span>
                        )}
                        {!photographer.hourlyRate && !photographer.dayRate && (
                          <span className="text-muted-foreground">Not set</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {photographer.stripeAccountId ? (
                        <Badge variant="default" className="gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Connected
                        </Badge>
                      ) : (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleConnectStripe(photographer.id)}
                          className="gap-1"
                        >
                          <DollarSign className="h-3 w-3" />
                          Connect
                        </Button>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm space-y-1">
                        <span>{photographer.totalBookings} bookings</span>
                        <span className="text-muted-foreground">${photographer.totalRevenue.toLocaleString()} revenue</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {photographer.isActive ? (
                        <Badge variant="default">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <XCircle className="h-3 w-3 mr-1" />
                          Inactive
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => {
                            setSelectedPhotographer(photographer);
                            // Edit dialog would open here
                          }}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => handleToggleActive(photographer.id, !photographer.isActive)}
                            className={photographer.isActive ? "text-amber-600" : "text-green-600"}
                          >
                            {photographer.isActive ? (
                              <>
                                <Pause className="h-4 w-4 mr-2" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleConnectStripe(photographer.id)}>
                            <DollarSign className="h-4 w-4 mr-2" />
                            Connect Stripe
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(photographer.id)}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}