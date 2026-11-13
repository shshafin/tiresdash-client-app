import {
  Blend,
  CalendarCog,
  Diameter,
  Grid2X2Plus,
  HomeIcon,
  List,
  LoaderPinwheel,
  Lock,
  Car,
  PencilRuler,
  PlusCircle,
  Ratio,
  ScissorsLineDashed,
  Settings2,
  SettingsIcon,
  ShipWheel,
  ShoppingBag,
  Signature,
  TruckIcon,
  User,
  UserIcon,
  LifeBuoy,
  ServerCog,
  ImageIcon,
  MessageSquare,
  FileText,
  LayoutGrid,
  Calendar,
} from "lucide-react";
import React from "react";

interface ILinkItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

interface ISidebarGroup {
  label: string;
  links: ILinkItem[];
}

export const userLinks: ISidebarGroup[] = [
  {
    label: "Account Control", // প্রোফাইল না বলে কন্ট্রোল বা হাব বলা বেশি প্রফেশনাল
    links: [
      {
        href: "/profile",
        label: "Personnel Profile", // "My Profile" থেকে আরও একটু ফরমাল এবং স্লিক
        icon: React.createElement(UserIcon, { className: "w-5 h-5" }),
      },
      {
        href: "/profile/settings",
        label: "Control Panel", // "Account Settings" এর বদলে মডার্ন নাম
        icon: React.createElement(SettingsIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Mission Logs", // "Orders" এর বদলে "Mission Logs" বা "Transaction Hub" বেশি স্পোর্টি
    links: [
      {
        href: "/profile/order",
        label: "Purchase Archives", // "Order History" থেকে আরও লাক্সারি ফিলিংস দেয়
        icon: React.createElement(ShoppingBag, { className: "w-5 h-5" }),
      },
      {
        href: "/profile/appointments", // যদি অ্যাপয়েন্টমেন্ট পেজ থাকে
        label: "Service Schedule",
        icon: React.createElement(Calendar, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Security Center", // শুধু সিকিউরিটি না বলে সেন্টার বললে একটা সেফটি ভাইব আসে
    links: [
      {
        href: "/profile/change-password",
        label: "Access Key Update", // "Change Password" এর বদলে আরও টেকনিক্যাল এবং কুল
        icon: React.createElement(Lock, { className: "w-5 h-5" }),
      },
    ],
  },
];

export const adminLinks: ISidebarGroup[] = [
  {
    label: "Dashboard",
    links: [
      {
        href: "/admin",
        label: "Admin Home",
        icon: React.createElement(HomeIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Security",
    links: [
      {
        href: "/admin/profile/change-password",
        label: "Change Password",
        icon: React.createElement(Lock, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Users",
    links: [
      {
        href: "/admin/users",
        label: "Regular Users",
        icon: React.createElement(User, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/fleet-users",
        label: "Fleet Accounts",
        icon: React.createElement(TruckIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Services",
    links: [
      {
        href: "/admin/service",
        label: "All Services",
        icon: React.createElement(ServerCog, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Categories",
    links: [
      {
        href: "/admin/category",
        label: "Product Categories",
        icon: React.createElement(Grid2X2Plus, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/driving-type",
        label: "Driving Types",
        icon: React.createElement(TruckIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Vehicle Specs",
    links: [
      {
        href: "/admin/year",
        label: "Years",
        icon: React.createElement(CalendarCog, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/make",
        label: "Makes",
        icon: React.createElement(Settings2, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/model",
        label: "Models",
        icon: React.createElement(Blend, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/trim",
        label: "Trims",
        icon: React.createElement(ScissorsLineDashed, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/tyre-size",
        label: "Tire Sizes",
        icon: React.createElement(LoaderPinwheel, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/brand",
        label: "Brands",
        icon: React.createElement(Signature, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/vehicle-type",
        label: "Body Types",
        icon: React.createElement(Car, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/tyre-ratio",
        label: "Tire Ratio",
        icon: React.createElement(Ratio, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/tyre-diameter",
        label: "Tire Diameter",
        icon: React.createElement(Diameter, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel-ratio",
        label: "Wheel Ratio",
        icon: React.createElement(ShipWheel, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel-width",
        label: "Wheel Width",
        icon: React.createElement(PencilRuler, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel-width-type",
        label: "Width Type",
        icon: React.createElement(LifeBuoy, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel-diameter",
        label: "Wheel Diameter",
        icon: React.createElement(Diameter, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Tires",
    links: [
      {
        href: "/admin/tire/create",
        label: "Create Tire",
        icon: React.createElement(PlusCircle, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/tire",
        label: "All Tires",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Wheels",
    links: [
      {
        href: "/admin/wheel/create",
        label: "Create Wheel",
        icon: React.createElement(PlusCircle, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel",
        label: "All Wheels",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Media",
    links: [
      {
        href: "/admin/upload/image",
        label: "Upload Images",
        icon: React.createElement(ImageIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Orders",
    links: [
      {
        href: "/admin/order",
        label: "All Orders",
        icon: React.createElement(ShoppingBag, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Deals",
    links: [
      {
        href: "/admin/deals",
        label: "All Deals",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/deals/create",
        label: "Create Deal",
        icon: React.createElement(PlusCircle, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Appointments",
    links: [
      {
        href: "/admin/appointment",
        label: "Schedule",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Blogs",
    links: [
      {
        href: "/admin/blog",
        label: "All Blogs",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/blog/create",
        label: "Create Blog",
        icon: React.createElement(PlusCircle, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Inquiries",
    links: [
      {
        href: "/admin/contact",
        label: "Messages",
        icon: React.createElement(MessageSquare, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Fleet Bookings",
    links: [
      {
        href: "/admin/fleet-appointments",
        label: "Fleet Schedule",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Fleet Support",
    links: [
      {
        href: "/admin/fleet-support",
        label: "Support Cases",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Fleet News",
    links: [
      {
        href: "/admin/fleet-news",
        label: "News List",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/fleet-news/create",
        label: "Post News",
        icon: React.createElement(PlusCircle, { className: "w-5 h-5" }),
      },
    ],
  },
];
