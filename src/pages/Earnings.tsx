import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { BottomNav } from "@/components/navigation/BottomNav";
import { 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  CreditCard,
  ArrowUpRight,
  Clock,
  Package,
  Star
} from "lucide-react";

export default function Earnings() {
  const weeklyData = [
    { day: "Mon", earnings: 850, orders: 6 },
    { day: "Tue", earnings: 1200, orders: 8 },
    { day: "Wed", earnings: 950, orders: 7 },
    { day: "Thu", earnings: 1450, orders: 10 },
    { day: "Fri", earnings: 1600, orders: 12 },
    { day: "Sat", earnings: 1800, orders: 14 },
    { day: "Sun", earnings: 1340, orders: 9 },
  ];

  const totalWeekly = weeklyData.reduce((sum, day) => sum + day.earnings, 0);
  const maxEarning = Math.max(...weeklyData.map(d => d.earnings));

  const transactions = [
    { id: "TXN001", type: "earning", amount: 1247, date: "Today", orders: 8 },
    { id: "TXN002", type: "earning", amount: 1650, date: "Yesterday", orders: 12 },
    { id: "TXN003", type: "withdrawal", amount: -5000, date: "2 days ago", status: "completed" },
    { id: "TXN004", type: "earning", amount: 950, date: "3 days ago", orders: 7 },
  ];

  return (
    <MobileLayout showHeader headerTitle="Earnings & Wallet">
      <div className="space-y-6 p-4">
        {/* Current Balance */}
        <Card className="border-2 border-success/20 bg-gradient-to-br from-success/5 to-success/10">
          <CardContent className="p-6 text-center">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Available Balance</p>
              <p className="text-4xl font-bold text-earning">₹12,847</p>
              <Button size="mobile" variant="success" className="w-full mt-4">
                <CreditCard className="h-5 w-5 mr-2" />
                Withdraw Money
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
              </div>
              <p className="text-2xl font-bold">₹{totalWeekly.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">This Week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2 bg-warning/20 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-warning" />
                </div>
              </div>
              <p className="text-2xl font-bold">₹34,250</p>
              <p className="text-sm text-muted-foreground">This Month</p>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Chart */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Weekly Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {weeklyData.map((day) => (
                <div key={day.day} className="flex items-center space-x-4">
                  <div className="w-8 text-sm font-medium text-muted-foreground">
                    {day.day}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold">₹{day.earnings}</span>
                      <span className="text-xs text-muted-foreground">{day.orders} orders</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(day.earnings / maxEarning) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="text-center">
            <CardContent className="p-3">
              <Package className="h-5 w-5 mx-auto mb-2 text-success" />
              <p className="text-lg font-bold">128</p>
              <p className="text-xs text-muted-foreground">Total Orders</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-3">
              <Clock className="h-5 w-5 mx-auto mb-2 text-primary" />
              <p className="text-lg font-bold">42.5h</p>
              <p className="text-xs text-muted-foreground">Online Hours</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-3">
              <Star className="h-5 w-5 mx-auto mb-2 text-warning" />
              <p className="text-lg font-bold">4.8</p>
              <p className="text-xs text-muted-foreground">Rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              Recent Transactions
              <Button variant="ghost" size="sm">View All</Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {transactions.map((txn) => (
              <div key={txn.id} className="flex items-center justify-between p-3 bg-accent/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    txn.type === 'earning' ? 'bg-success/20' : 'bg-primary/20'
                  }`}>
                    {txn.type === 'earning' ? 
                      <DollarSign className="h-4 w-4 text-success" /> :
                      <ArrowUpRight className="h-4 w-4 text-primary" />
                    }
                  </div>
                  <div>
                    <p className="font-semibold text-sm">
                      {txn.type === 'earning' ? 'Daily Earnings' : 'Withdrawal'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {txn.date}
                      {txn.orders && ` • ${txn.orders} orders`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    txn.amount > 0 ? 'text-success' : 'text-muted-foreground'
                  }`}>
                    {txn.amount > 0 ? '+' : ''}₹{Math.abs(txn.amount)}
                  </p>
                  {txn.status && (
                    <Badge variant="secondary" className="text-xs">
                      {txn.status}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}