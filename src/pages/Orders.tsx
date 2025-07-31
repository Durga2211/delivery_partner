import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { BottomNav } from "@/components/navigation/BottomNav";
import { 
  MapPin, 
  Clock, 
  Phone, 
  Navigation,
  Package,
  CheckCircle,
  Timer,
  DollarSign
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Orders() {
  const [activeOrder, setActiveOrder] = useState<string | null>("ORD001");
  const { toast } = useToast();

  const currentOrder = {
    id: "ORD001",
    restaurant: {
      name: "Pizza Palace",
      address: "Shop 12, MG Road, Sector 14",
      phone: "+91 98765 43210"
    },
    customer: {
      name: "Rajesh Kumar",
      address: "Flat 304, Sunrise Apartments, Sector 18",
      phone: "+91 87654 32109"
    },
    items: [
      { name: "Margherita Pizza (Large)", qty: 1, price: 280 },
      { name: "Garlic Bread", qty: 2, price: 120 },
      { name: "Coke (500ml)", qty: 1, price: 40 }
    ],
    total: 440,
    deliveryFee: 35,
    status: "picked_up",
    estimatedTime: "12 mins",
    distance: "2.3 km"
  };

  const handleStatusUpdate = (status: string) => {
    const messages = {
      arrived_restaurant: "Arrived at restaurant",
      picked_up: "Order picked up successfully",
      arrived_customer: "Arrived at delivery location",
      delivered: "Order delivered successfully"
    };
    
    toast({
      title: "Status Updated",
      description: messages[status as keyof typeof messages],
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "assigned": return "bg-pending/20 text-pending";
      case "arrived_restaurant": return "bg-warning/20 text-warning";
      case "picked_up": return "bg-primary/20 text-primary";
      case "arrived_customer": return "bg-success/20 text-success";
      case "delivered": return "bg-success/20 text-success";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  if (!activeOrder) {
    return (
      <MobileLayout showHeader headerTitle="Orders">
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
          <Package className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Active Orders</h2>
          <p className="text-muted-foreground mb-6">
            Turn on your online status to start receiving orders
          </p>
          <Button size="mobile" variant="mobile">
            Go Online
          </Button>
        </div>
        <BottomNav />
      </MobileLayout>
    );
  }

  return (
    <MobileLayout showHeader headerTitle="Active Order">
      <div className="space-y-4 p-4">
        {/* Order Header */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold text-lg">Order {currentOrder.id}</h3>
                <p className="text-sm text-muted-foreground">
                  {currentOrder.distance} • Est. {currentOrder.estimatedTime}
                </p>
              </div>
              <Badge className={getStatusColor(currentOrder.status)}>
                {currentOrder.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-earning">
                <DollarSign className="h-5 w-5" />
                <span className="font-bold text-lg">₹{currentOrder.total + currentOrder.deliveryFee}</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Timer className="h-4 w-4" />
                <span className="text-sm">{currentOrder.estimatedTime} left</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Restaurant Details */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-destructive" />
              Pickup from Restaurant
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <h4 className="font-semibold">{currentOrder.restaurant.name}</h4>
              <p className="text-sm text-muted-foreground">{currentOrder.restaurant.address}</p>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Phone className="h-4 w-4 mr-2" />
                Call Restaurant
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <Navigation className="h-4 w-4 mr-2" />
                Navigate
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Customer Details */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-success" />
              Deliver to Customer
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <h4 className="font-semibold">{currentOrder.customer.name}</h4>
              <p className="text-sm text-muted-foreground">{currentOrder.customer.address}</p>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Phone className="h-4 w-4 mr-2" />
                Call Customer
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <Navigation className="h-4 w-4 mr-2" />
                Navigate
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Order Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {currentOrder.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                <div>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-sm text-muted-foreground ml-2">x{item.qty}</span>
                </div>
                <span className="font-semibold">₹{item.price}</span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2 border-t border-border font-bold">
              <span>Total Amount</span>
              <span className="text-earning">₹{currentOrder.total + currentOrder.deliveryFee}</span>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pb-4">
          {currentOrder.status === "assigned" && (
            <Button 
              size="xl" 
              variant="warning" 
              className="w-full"
              onClick={() => handleStatusUpdate("arrived_restaurant")}
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Arrived at Restaurant
            </Button>
          )}
          
          {currentOrder.status === "arrived_restaurant" && (
            <Button 
              size="xl" 
              variant="mobile" 
              className="w-full"
              onClick={() => handleStatusUpdate("picked_up")}
            >
              <Package className="h-5 w-5 mr-2" />
              Picked Up Order
            </Button>
          )}
          
          {currentOrder.status === "picked_up" && (
            <Button 
              size="xl" 
              variant="warning" 
              className="w-full"
              onClick={() => handleStatusUpdate("arrived_customer")}
            >
              <MapPin className="h-5 w-5 mr-2" />
              Arrived at Customer
            </Button>
          )}
          
          {currentOrder.status === "arrived_customer" && (
            <Button 
              size="xl" 
              variant="success" 
              className="w-full"
              onClick={() => handleStatusUpdate("delivered")}
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Mark as Delivered
            </Button>
          )}
        </div>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}