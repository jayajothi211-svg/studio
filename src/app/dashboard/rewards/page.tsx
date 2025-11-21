import { MOCK_REWARDS, MOCK_USER } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Coins } from 'lucide-react';

export default function RewardsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Redeem Rewards</h1>
          <p className="text-muted-foreground">Use your EcoTokens to claim exciting rewards.</p>
        </div>
        <div className="flex items-center gap-2 p-2 px-4 rounded-full bg-primary/10 text-primary font-bold">
            <Coins className="h-5 w-5" />
            <span>{MOCK_USER.points.toLocaleString()}</span>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MOCK_REWARDS.map((reward) => (
          <Card key={reward.id} className="flex flex-col">
            <CardHeader className="p-0">
                <div className="relative w-full aspect-[4/3]">
                    <Image
                        src={reward.image}
                        alt={reward.name}
                        layout="fill"
                        objectFit="cover"
                        className="rounded-t-lg"
                        data-ai-hint="reward image"
                    />
                </div>
            </CardHeader>
            <CardContent className="flex-1 pt-6">
              <CardTitle>{reward.name}</CardTitle>
              <CardDescription className="mt-2">{reward.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
                <div className="flex items-center font-bold text-lg text-primary">
                    <Coins className="h-5 w-5 mr-2" />
                    {reward.cost}
                </div>
              <Button className="w-full" disabled={MOCK_USER.points < reward.cost}>
                {MOCK_USER.points >= reward.cost ? 'Redeem' : 'Not Enough Tokens'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
