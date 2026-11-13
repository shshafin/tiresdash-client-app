"use client";

import { NavbarItem } from "@heroui/navbar";
import React from "react";
import NavbarDropdown from "./NavbarDropdown";
import { useUser } from "@/src/context/user.provider";
import Link from "next/link";
import { Button } from "@heroui/button";
import { Truck } from "lucide-react";

export const NavbarLogin = () => {
  const { user } = useUser();
  const isFleetUser = user?.role === "fleet_user";

  return (
    <>
      {user?.email ? (
        <div className="flex items-center gap-3">
          {/* ✅ যদি ফ্লিট ইউজার লগইন থাকে, তবে তাকে ড্যাশবোর্ডে যাওয়ার কুইক বাটন দাও */}
          {isFleetUser && (
            <NavbarItem className="hidden lg:flex">
              <Link href="/fleet-portal">
                <Button
                  variant="flat"
                  color="danger"
                  size="sm"
                  className="font-black italic uppercase text-[10px] rounded-xl border border-rose-600/20"
                  startContent={<Truck size={14} />}>
                  Fleet Dashboard
                </Button>
              </Link>
            </NavbarItem>
          )}
          <NavbarItem className="flex gap-2">
            <NavbarDropdown />
          </NavbarItem>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {/* ✅ ফ্লিট এন্ট্রি পয়েন্ট: নতুন বা পুরাতন ফ্লিট ইউজারদের জন্য */}
          <NavbarItem className="hidden md:flex">
            <Link href="/fleet-portal/register">
              <Button
                variant="light"
                className="font-bold italic uppercase text-[11px] text-gray-500 hover:text-rose-600">
                Fleet Portal
              </Button>
            </Link>
          </NavbarItem>

          <NavbarItem className="flex gap-2">
            <Link href={`/login`}>
              <Button
                color="primary"
                variant="flat"
                className="font-bold uppercase italic text-xs rounded-xl">
                Login
              </Button>
            </Link>
          </NavbarItem>
        </div>
      )}
    </>
  );
};

export const NavbarLoginMobile = () => {
  const { user }: any = useUser();
  return (
    <div className="flex items-center gap-2">
      {!user?.email && (
        <Link href="/fleet-portal/register">
          <Button
            size="sm"
            variant="light"
            className="text-[10px] font-bold uppercase italic">
            Fleet
          </Button>
        </Link>
      )}
      {user?.email ? (
        <NavbarDropdown />
      ) : (
        <Link href={`/login`}>
          <Button
            size="sm"
            color="primary"
            variant="flat"
            className="font-bold uppercase italic text-xs">
            Login
          </Button>
        </Link>
      )}
    </div>
  );
};
