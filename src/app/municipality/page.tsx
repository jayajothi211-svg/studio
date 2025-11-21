import { StatCard } from '@/components/stat-card';
import { MOCK_MUNICIPALITY_STATS, MOCK_USER_LEADERBOARD, MOCK_WASTE_DISTRIBUTION, MOCK_RECYCLING_TREND } from '@/lib/data';
import { Recycle, Users, Trash2, AlertTriangle } from 'lucide-react';
import { WasteDistributionChart, RecyclingTrendChart } from '@/components/charts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export default function MunicipalityPage() {
    return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Municipality Dashboard</h1>
        <p className="text-muted-foreground">An overview of waste management and recycling activities.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Waste Collected" value={`${(MOCK_MUNICIPALITY_STATS.totalWaste / 1000).toFixed(1)} tons`} icon={Recycle} />
        <StatCard title="Active Users" value={MOCK_MUNICIPALITY_STATS.activeUsers.toLocaleString()} icon={Users} />
        <StatCard title="Recycling Rate" value={`${MOCK_MUNICIPALITY_STATS.recyclingRate}%`} icon={Recycle} />
        <StatCard title="Full Bins" value={MOCK_MUNICIPALITY_STATS.binsFull} icon={AlertTriangle} description="Requiring immediate attention"/>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Recycling Trend</CardTitle>
                <CardDescription>Total vs. Recyclable waste over the last 6 months.</CardDescription>
            </CardHeader>
            <CardContent>
                <RecyclingTrendChart data={MOCK_RECYCLING_TREND} />
            </CardContent>
        </Card>
         <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Waste Distribution</CardTitle>
                 <CardDescription>Breakdown of collected waste by type.</CardDescription>
            </CardHeader>
            <CardContent>
                <WasteDistributionChart data={MOCK_WASTE_DISTRIBUTION} />
            </CardContent>
        </Card>
      </div>

       <Card>
          <CardHeader>
            <CardTitle>Top Users</CardTitle>
            <CardDescription>Most active users in the platform.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Rank</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead className="text-right">Points</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {MOCK_USER_LEADERBOARD.map((user, index) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-bold">#{index + 1}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={`https://picsum.photos/seed/${102+index}/100/100`} alt={user.name} />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span>{user.name}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right font-bold text-primary">{user.points.toLocaleString()}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          </CardContent>
        </Card>
    </div>
  );
}
