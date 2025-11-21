import { MOCK_DISPOSALS } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Disposal History</h1>
        <p className="text-muted-foreground">A complete record of your recycling activities.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Disposals</CardTitle>
          <CardDescription>You have made {MOCK_DISPOSALS.length} disposals so far.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Waste Type</TableHead>
                <TableHead>Weight (kg)</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">EcoTokens</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_DISPOSALS.map((disposal) => (
                <TableRow key={disposal.id}>
                  <TableCell>
                    <Badge variant="outline">{disposal.wasteType}</Badge>
                  </TableCell>
                  <TableCell>{disposal.weight.toFixed(2)}</TableCell>
                  <TableCell>{format(new Date(disposal.timestamp), 'PPpp')}</TableCell>
                  <TableCell className="text-right font-medium text-primary">+{disposal.ecoTokens}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
