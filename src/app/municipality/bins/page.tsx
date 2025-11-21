import { MOCK_BINS } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/button';

const getStatusVariant = (status: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (status) {
        case 'Full': return 'destructive';
        case 'Needs Maintenance': return 'secondary';
        case 'Filling': return 'default';
        default: return 'outline';
    }
}

export default function MunicipalityBinsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Smart Bin Monitoring</h1>
        <p className="text-muted-foreground">Live status of all smart bins in the city.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Bin Status</CardTitle>
          <CardDescription>Real-time data from the smart bin network.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bin ID</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Fullness</TableHead>
                <TableHead>Last Emptied</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_BINS.map((bin) => (
                <TableRow key={bin.id}>
                  <TableCell className="font-medium">{bin.id}</TableCell>
                  <TableCell>{bin.location}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(bin.status)}>{bin.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <Progress value={bin.fullness} className="w-24 h-2" />
                        <span>{bin.fullness}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{formatDistanceToNow(new Date(bin.lastEmptied), { addSuffix: true })}</TableCell>
                  <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
