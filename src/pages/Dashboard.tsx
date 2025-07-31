import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { BottomNav } from "@/components/navigation/BottomNav";
import { 
  DollarSign, 
  Package, 
  Clock, 
  TrendingUp, 
  Bell,
  User,
  MapPin,
  Star
} from "lucide-react";

export default function Dashboard() {
  const [isOnline, setIsOnline] = useState(false);

  const stats = [
    { label: "Today's Earnings", value: "₹1,247", icon: DollarSign, color: "text-earning" },
    { label: "Orders Completed", value: "8", icon: Package, color: "text-success" },
    { label: "Hours Online", value: "6.5", icon: Clock, color: "text-primary" },
    { label: "Weekly Earnings", value: "₹8,540", icon: TrendingUp, color: "text-warning" },
  ];

  const recentOrders = [
    { id: "#ORD001", restaurant: "Pizza Palace", customer: "Rajesh K.", amount: "₹240", status: "delivered" },
    { id: "#ORD002", restaurant: "Burger King", customer: "Priya S.", amount: "₹180", status: "delivered" },
    { id: "#ORD003", restaurant: "McDonald's", customer: "Amit P.", amount: "₹320", status: "delivered" },
  ];

  return (
    <MobileLayout>
      <div className="space-y-6 p-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Good Morning!</h1>
            <p className="text-muted-foreground">Ready to start earning today?</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full"></span>
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Online Status Toggle */}
        <Card className="border-2 border-dashed border-primary/20 bg-gradient-to-br from-primary/5 to-primary-glow/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h3 className="text-lg font-bold">
                  {isOnline ? "You're Online!" : "Go Online"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isOnline 
                    ? "You'll receive new orders" 
                    : "Start receiving orders"
                  }
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-online animate-pulse' : 'bg-offline'}`} />
                <Switch
                  checked={isOnline}
                  onCheckedChange={setIsOnline}
                  className="data-[state=checked]:bg-online"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border border-border/50 shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-accent/20`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button variant="mobile" size="mobile" className="h-20 flex-col">
            <MapPin className="h-6 w-6 mb-2" />
            View Map
          </Button>
          <Button variant="outline" size="mobile" className="h-20 flex-col border-2">
            <Star className="h-6 w-6 mb-2" />
            My Rating: 4.8
          </Button>
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              Recent Orders
              <Button variant="ghost" size="sm">View All</Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-accent/20 rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm">{order.id}</span>
                    <span className="px-2 py-1 bg-success/20 text-success text-xs rounded-full font-medium">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{order.restaurant}</p>
                  <p className="text-xs text-muted-foreground">To: {order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-earning">{order.amount}</p>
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