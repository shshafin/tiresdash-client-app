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
  CalendarDays,
  Image as ImageIcon,
  MessageSquare,
  FileText,
  Percent,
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
    label: "Account",
    links: [
      {
        href: "/profile",
        label: "My Profile",
        icon: React.createElement(UserIcon, { className: "w-5 h-5" }),
      },
      {
        href: "/profile/settings",
        label: "Settings",
        icon: React.createElement(SettingsIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Activities",
    links: [
      {
        href: "/profile/order",
        label: "My Orders",
        icon: React.createElement(ShoppingBag, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Security",
    links: [
      {
        href: "/profile/change-password",
        label: "Change Password",
        icon: React.createElement(Lock, { className: "w-5 h-5" }),
      },
    ],
  },
];

export const adminLinks: ISidebarGroup[] = [
  {
    label: "Overview",
    links: [
      {
        href: "/admin",
        label: "Admin Home",
        icon: React.createElement(HomeIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Users",
    links: [
      {
        href: "/admin/users",
        label: "All Users",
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
    label: "Services & Specs",
    links: [
      {
        href: "/admin/service",
        label: "Services",
        icon: React.createElement(ServerCog, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/category",
        label: "Categories",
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
    label: "Vehicle Data",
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
        href: "/admin/brand",
        label: "Brands",
        icon: React.createElement(Signature, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/vehicle-type",
        label: "Body Types",
        icon: React.createElement(Car, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Tire Specs",
    links: [
      {
        href: "/admin/tyre-size",
        label: "Sizes",
        icon: React.createElement(LoaderPinwheel, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/tyre-ratio",
        label: "Aspect Ratios",
        icon: React.createElement(Ratio, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/tyre-diameter",
        label: "Diameters",
        icon: React.createElement(Diameter, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Wheel Specs",
    links: [
      {
        href: "/admin/wheel-ratio",
        label: "Ratios",
        icon: React.createElement(ShipWheel, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel-width",
        label: "Widths",
        icon: React.createElement(PencilRuler, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel-width-type",
        label: "Width Types",
        icon: React.createElement(LifeBuoy, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel-diameter",
        label: "Diameters",
        icon: React.createElement(Diameter, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Inventory",
    links: [
      {
        href: "/admin/tire",
        label: "All Tires",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/tire/create",
        label: "Add Tire",
        icon: React.createElement(PlusCircle, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel",
        label: "All Wheels",
        icon: React.createElement(List, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/wheel/create",
        label: "Add Wheel",
        icon: React.createElement(PlusCircle, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Media",
    links: [
      {
        href: "/admin/upload/image",
        label: "Image Assets",
        icon: React.createElement(ImageIcon, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Sales & Support",
    links: [
      {
        href: "/admin/order",
        label: "Orders",
        icon: React.createElement(ShoppingBag, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/appointment",
        label: "Appointments",
        icon: React.createElement(CalendarDays, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/contact",
        label: "Inquiries",
        icon: React.createElement(MessageSquare, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Marketing",
    links: [
      {
        href: "/admin/deals",
        label: "Deals",
        icon: React.createElement(Percent, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/blog",
        label: "Blogs",
        icon: React.createElement(FileText, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Fleet Portal Admin",
    links: [
      {
        href: "/admin/fleet-appointments",
        label: "Fleet Bookings",
        icon: React.createElement(CalendarDays, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/fleet-support",
        label: "Fleet Support",
        icon: React.createElement(LifeBuoy, { className: "w-5 h-5" }),
      },
      {
        href: "/admin/fleet-news",
        label: "Fleet Updates",
        icon: React.createElement(FileText, { className: "w-5 h-5" }),
      },
    ],
  },
  {
    label: "Security",
    links: [
      {
        href: "/admin/profile/change-password",
        label: "Password",
        icon: React.createElement(Lock, { className: "w-5 h-5" }),
      },
    ],
  },
];
