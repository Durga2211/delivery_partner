import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  DollarSign,
  Utensils,
  ShoppingCart,
  Pill,
  Truck,
  Filter
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Orders() {
  const [activeFilter, setActiveFilter] = useState("all");
  const { toast } = useToast();

  const activeOrders = [
    {
      id: "FD001",
      type: "food",
      service: "Food Delivery",
      restaurant: "Pizza Palace",
      customer: "Rajesh Kumar",
      customerAddress: "Flat 304, Sunrise Apartments, Sector 18",
      restaurantAddress: "Shop 12, MG Road, Sector 14",
      customerPhone: "+91 87654 32109",
      restaurantPhone: "+91 98765 43210",
      items: [
        { name: "Margherita Pizza (Large)", qty: 1, price: 280 },
        { name: "Garlic Bread", qty: 2, price: 120 }
      ],
      total: 400,
      deliveryFee: 35,
      status: "picked_up",
      estimatedTime: "12 mins",
      distance: "2.3 km"
    },
    {
      id: "GR002", 
      type: "grocery",
      service: "Grocery Delivery",
      restaurant: "BigBasket Store",
      customer: "Priya Sharma",
      customerAddress: "House 45, Green Valley, Sector 22",
      restaurantAddress: "BigBasket Warehouse, Sector 12",
      customerPhone: "+91 76543 21098",
      restaurantPhone: "+91 98765 11111",
      items: [
        { name: "Rice (5kg)", qty: 1, price: 250 },
        { name: "Dal (1kg)", qty: 2, price: 180 },
        { name: "Cooking Oil (1L)", qty: 1, price: 120 }
      ],
      total: 550,
      deliveryFee: 25,
      status: "assigned",
      estimatedTime: "25 mins",
      distance: "4.1 km"
    }
  ];

  const completedOrders = [
    {
      id: "PH003",
      type: "pharmacy", 
      service: "Medicine Delivery",
      restaurant: "Apollo Pharmacy",
      customer: "Amit Patel",
      total: 180,
      deliveryFee: 15,
      status: "delivered",
      completedAt: "2 hours ago"
    },
    {
      id: "CR004",
      type: "courier",
      service: "Courier Service", 
      restaurant: "Document Pickup",
      customer: "Suresh Mishra",
      total: 120,
      deliveryFee: 20,
      status: "delivered", 
      completedAt: "4 hours ago"
    }
  ];

  const getServiceIcon = (type: string) => {
    switch (type) {
      case "food": return Utensils;
      case "grocery": return ShoppingCart;
      case "pharmacy": return Pill;
      case "courier": return Truck;
      default: return Package;
    }
  };

  const getServiceColor = (type: string) => {
    switch (type) {
      case "food": return "bg-food/20 text-food";
      case "grocery": return "bg-grocery/20 text-grocery";
      case "pharmacy": return "bg-pharmacy/20 text-pharmacy";
      case "courier": return "bg-courier/20 text-courier";
      default: return "bg-primary/20 text-primary";
    }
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

  const handleStatusUpdate = (orderId: string, status: string) => {
    const messages = {
      arrived_restaurant: "Arrived at pickup location",
      picked_up: "Order picked up successfully",
      arrived_customer: "Arrived at delivery location", 
      delivered: "Order delivered successfully"
    };
    
    toast({
      title: "Status Updated",
      description: messages[status as keyof typeof messages],
    });
  };

  if (activeOrders.length === 0) {
    return (
      <MobileLayout showHeader headerTitle="Orders">
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
          <Package className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Active Orders</h2>
          <p className="text-muted-foreground mb-6">
            Turn on your online status to start receiving multi-service orders
          </p>
          <Button size="mobile" variant="mobile" className="bg-gradient-primary">
            Go Online
          </Button>
        </div>
        <BottomNav />
      </MobileLayout>
    );
  }

  return (
    <MobileLayout showHeader headerTitle="Multi-Service Orders">
      <div className="space-y-4 p-4">
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="active">Active ({activeOrders.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedOrders.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activeOrders.map((order) => {
              const ServiceIcon = getServiceIcon(order.type);
              return (
                <Card key={order.id} className="shadow-card border-l-4 border-l-primary">
                  <CardContent className="p-4 space-y-4">
                    {/* Order Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${getServiceColor(order.type)}`}>
                          <ServiceIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold">Order {order.id}</h3>
                          <p className="text-sm text-muted-foreground">{order.service}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        {order.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>

                    {/* Order Info */}
                    <div className="grid grid-cols-2 gap-4 py-3 bg-gradient-card rounded-lg px-3">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-earning" />
                        <span className="font-bold">₹{order.total + order.deliveryFee}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Timer className="h-4 w-4 text-primary" />
                        <span className="text-sm">{order.estimatedTime}</span>
                      </div>
                    </div>

                    {/* Pickup Location */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-destructive" />
                        Pickup: {order.restaurant}
                      </h4>
                      <p className="text-sm text-muted-foreground pl-6">{order.restaurantAddress}</p>
                    </div>

                    {/* Delivery Location */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-success" />
                        Deliver to: {order.customer}
                      </h4>
                      <p className="text-sm text-muted-foreground pl-6">{order.customerAddress}</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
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

                      {/* Status Update Button */}
                      {order.status === "assigned" && (
                        <Button 
                          size="mobile" 
                          variant="warning" 
                          className="w-full"
                          onClick={() => handleStatusUpdate(order.id, "arrived_restaurant")}
                        >
                          <CheckCircle className="h-5 w-5 mr-2" />
                          Arrived at Pickup
                        </Button>
                      )}
                      
                      {order.status === "arrived_restaurant" && (
                        <Button 
                          size="mobile" 
                          variant="mobile" 
                          className="w-full"
                          onClick={() => handleStatusUpdate(order.id, "picked_up")}
                        >
                          <Package className="h-5 w-5 mr-2" />
                          Picked Up Order
                        </Button>
                      )}
                      
                      {order.status === "picked_up" && (
                        <Button 
                          size="mobile" 
                          variant="warning" 
                          className="w-full"
                          onClick={() => handleStatusUpdate(order.id, "arrived_customer")}
                        >
                          <MapPin className="h-5 w-5 mr-2" />
                          Arrived at Customer
                        </Button>
                      )}
                      
                      {order.status === "arrived_customer" && (
                        <Button 
                          size="mobile" 
                          variant="success" 
                          className="w-full"
                          onClick={() => handleStatusUpdate(order.id, "delivered")}
                        >
                          <CheckCircle className="h-5 w-5 mr-2" />
                          Mark as Delivered
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedOrders.map((order) => {
              const ServiceIcon = getServiceIcon(order.type);
              return (
                <Card key={order.id} className="shadow-card opacity-75">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${getServiceColor(order.type)}`}>
                          <ServiceIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold">Order {order.id}</h3>
                          <p className="text-sm text-muted-foreground">{order.service}</p>
                          <p className="text-xs text-muted-foreground">{order.completedAt}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-earning">₹{order.total + order.deliveryFee}</p>
                        <Badge className="bg-success/20 text-success">Delivered</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </TabsContent>
        </Tabs>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}