import { StatCard } from '@/components/stat-card';
import { MOCK_USER, MOCK_DISPOSALS, MOCK_USER_LEADERBOARD } from '@/lib/data';
import { Coins, Recycle, Leaf, Users } from 'lucide-react';
import { WasteDisposalDialog } from '@/components/waste-disposal-dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';

export default function DashboardPage() {
    const carbonSaved = (MOCK_DISPOSALS.reduce((acc, d) => acc + d.weight, 0) * 0.5).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, {MOCK_USER.name}!</h1>
          <p className="text-muted-foreground">Here's a summary of your green activities.</p>
        </div>
        <WasteDisposalDialog />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="EcoTokens" value={MOCK_USER.points.toLocaleString()} icon={Coins} description="Your current balance" />
        <StatCard title="Total Recycled" value={`${MOCK_DISPOSALS.length} items`} icon={Recycle} description="Items you've recycled" />
        <StatCard title="Carbon Saved (Est.)" value={`${carbonSaved} kg`} icon={Leaf} description="CO₂ equivalent" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your last few disposals.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Tokens</TableHead>
                  <TableHead className="text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_DISPOSALS.slice(0, 5).map((disposal) => (
                  <TableRow key={disposal.id}>
                    <TableCell>
                      <Badge variant="outline">{disposal.wasteType}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium text-primary">+{disposal.ecoTokens}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{formatDistanceToNow(new Date(disposal.timestamp), { addSuffix: true })}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
            <CardDescription>See how you rank among fellow eco-warriors.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="space-y-4">
              {MOCK_USER_LEADERBOARD.map((user, index) => (
                <div key={user.id} className="flex items-center gap-4">
                  <div className="font-semibold text-muted-foreground">#{index + 1}</div>
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={`https://picsum.photos/seed/${102+index}/100/100`} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 font-medium">{user.name}</div>
                  <div className="font-bold text-primary">{user.points.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
