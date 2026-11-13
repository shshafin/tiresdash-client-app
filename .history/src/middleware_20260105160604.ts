import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { jwtDecode } from "jwt-decode";

// ✅ ফ্লিট লগইন রুটটি এখানে অ্যাড করা হয়েছে
const AuthRoutes = [
  "/login",
  "/register",
  "/fleet-login",
  "/fleet-portal/register",
];

type Role = keyof typeof roleBasedRoutes;

const roleBasedRoutes = {
  user: [/^\/profile/],
  admin: [/^\/admin/],
  // ✅ ফ্লিট ইউজারের জন্য রুট ডিফাইন করা হলো
  fleet_user: [/^\/fleet-portal/],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = (await cookies()).get("accessToken")?.value;

  // ১. যদি টোকেন না থাকে
  if (!accessToken) {
    // ইউজার যদি অলরেডি লগইন/রেজিস্ট্রেশন পেজে থাকে, তবে যেতে দাও
    if (AuthRoutes.includes(pathname)) {
      return NextResponse.next();
    } else {
      // প্রোটেক্টেড রুটে যাওয়ার চেষ্টা করলে লগইনে পাঠিয়ে দাও
      // ফ্লিট রুটে যাওয়ার চেষ্টা করলে ফ্লিট লগইনে পাঠানো ভালো
      if (pathname.startsWith("/fleet-portal")) {
        return NextResponse.redirect(
          new URL(`/fleet-login?redirect=${pathname}`, request.url)
        );
      }
      return NextResponse.redirect(
        new URL(`/login?redirect=${pathname}`, request.url)
      );
    }
  }

  // ২. টোকেন থাকলে ডিকোড করো
  let user: any;
  try {
    user = jwtDecode<any>(accessToken);
  } catch (error) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!user) return NextResponse.redirect(new URL("/login", request.url));

  // ৩. রোল ভিত্তিক রুট পারমিশন চেক
  if (user?.role && roleBasedRoutes[user?.role as Role]) {
    const routes = roleBasedRoutes[user?.role as Role];

    if (routes.some((route) => pathname.match(route))) {
      return NextResponse.next();
    }
  }

  // ৪. যদি লগইন করা ইউজার ভুল রুটে যায় (যেমন ইউজার ফ্লিট পোর্টালে) বা এক্সেস না থাকে
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  // ✅ ফ্লিট পোর্টালের রুটগুলো ম্যাচারে অ্যাড করা হয়েছে
  matcher: [
    "/profile",
    "/profile/:page*",
    "/admin",
    "/admin/:page*",
    "/fleet-portal",
    "/fleet-portal/:page*",
  ],
};
