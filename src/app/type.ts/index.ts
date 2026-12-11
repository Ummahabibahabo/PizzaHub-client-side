import { IconType } from "react-icons";

export type DashboardSidebarItem = {
  title: string;
  href: string;
  icon: IconType;
};

export type TDashboardbarItem = {
  name: string;
  email: string;
  image?: string;
  role: string;
  createdAt: string;
};
export type TUser = "vendor" | "customer" | "admin";
export interface MenuItem {
  _id: string;
  itemName: string;
  category: string;
  description: string;
  price: string;
  location: string;
  image: string;
  vendorId?: string;
  vendorName?: string;
  vendorEmail?: string;
  vendorTime?: Date;
  vendorImage?: string | null;
  status: "Pending" | "Approved" | "Rejected";
  isActive?: boolean;
  createdAt: string;
  reviews?: {
  orderId: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}[];

}
export type Review = {
  orderId: string;
  itemId: string;
  rating: number;
  comment: string;
};
export interface CategoryCount {
  name: string;
  count: number;
}
export interface OrderData {
  deliveryDate: string;
  deliveryAddress: string;
}
export type Order = {
  _id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerImage: string;
  deliveryDate: string;
  deliveryAddress: string;
  itemId: string;
  itemName: string;
  itemImage: string;
  category: string;
  price: string;
  quantity: number;
  totalPrice: number;
  vendorName: string;
  vendorEmail: string;
  vendorImage: string;
  requestDate: string;
  customerMessage?: string;
  orderStatus: "Pending" | "Accepted" | "Rejected" | "Cancelled";
};
export type User = {
  _id: string;
  name: string;
  email: string;
  image: string;
  role: string;
  premium?: boolean;
  isBlocked?: boolean;
  createdAt: string;
  updatedAt: string;
};
