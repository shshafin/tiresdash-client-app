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
  Building2,
  History,
  CalendarCheck,
  ClipboardList,
  FileStack,
  CreditCard,
  ShieldCheck,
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
    label: "Overview", // জেনারেল ইনফরমেশনের জন্য
    links: [
      {
        href: "/profile",
        label: "My Dashboard", // যেহেতু এটা প্রোফাইল পেজ কিন্তু কাজ করে ড্যাশবোর্ড হিসেবে
        icon: React.createElement(UserIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "My Activity", // ইউজারের কাজের হিস্ট্রি
    links: [
      {
        href: "/profile/order",
        label: "My Orders", // "Order History" এর চেয়ে "My Orders" বেশি পার্সোনাল এবং ইউজার ফ্রেন্ডলি
        icon: React.createElement(ShoppingBag, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Settings", // ইউজার সেটিংস
    links: [
      {
        href: "/profile/settings",
        label: "Account Details", // সেটিংস পেজে সাধারণত নাম-ঠিকানা থাকে, তাই "Account Details" অর্থবহ
        icon: React.createElement(SettingsIcon, { className: "w-5 h-5" }),
      },
      {
        href: "/profile/change-password",
        label: "Password & Security", // ইউজার সহজেই বুঝবে এখান থেকে পাসওয়ার্ড পাল্টানো যায়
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

export const fleetLinks = [
  {
    label: "Main Dashboard",
    links: [
      {
        href: "/fleet-portal",
        label: "Fleet Overview",
        icon: React.createElement(LayoutGrid, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Operations",
    links: [
      {
        href: "/fleet-portal/my-fleet",
        label: "Fleet Units",
        icon: React.createElement(Car, { className: "w-5 h-5" }),
      },
      {
        href: "/fleet-portal/schedule-appointment", // তোর ফোল্ডার নেম অনুযায়ী
        label: "Schedule Service",
        icon: React.createElement(CalendarCheck, { className: "w-5 h-5" }),
      },
      {
        href: "/fleet-portal/my-appointments", // তোর অ্যাপয়েন্টমেন্ট লিস্ট পেজ
        label: "Service Manifests",
        icon: React.createElement(ClipboardList, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Billing & Finance",
    links: [
      {
        href: "/fleet-portal/invoices",
        label: "Invoices & Statements",
        icon: React.createElement(FileStack, { className: "w-5 h-5" }),
      },
      {
        href: "/fleet-portal/payments",
        label: "Payment Methods",
        icon: React.createElement(CreditCard, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Resources",
    links: [
      {
        href: "/fleet-portal/support",
        label: "Fleet Support",
        icon: React.createElement(LifeBuoy, { className: "w-5 h-5" }),
      },
      {
        href: "/fleet-portal/faq",
        label: "Resources & FAQ",
        icon: React.createElement(MessageSquare, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Account Management",
    links: [
      {
        href: "/fleet-portal/company",
        label: "Business Profile",
        icon: React.createElement(Building2, { className: "w-5 h-5" }),
      },
      {
        href: "/fleet-portal/security",
        label: "Access & Security",
        icon: React.createElement(ShieldCheck, { className: "w-5 h-5" }),
      },
    ],
  },
];
