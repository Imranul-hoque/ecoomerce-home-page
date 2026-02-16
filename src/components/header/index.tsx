"use client";

import { ChevronDown, MapPin, SearchIcon, ShoppingBasket, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const Header = () => {
  return (
    <div className="z-40 fixed top-0 left-0 right-0 bg-neutral-900 border-b border-gray-400">
      <div className="flex items-center justify-between lg:justify-start gap-x-3 h-18 px-4 md:px-6 lg:px-8">
        {/* Logo */}
        <Link href={"/"}>
          <Image src={"/logo.svg"} alt="Logo" width={40} height={40} />
        </Link>

        {/* Delivery */}
        <div className="flex items-center gap-x-1 hover:border p-1 border-white">
          <MapPin className="size-4 text-white" />
          <div className="flex flex-col">
            <p className="text-muted-foreground text-xs">Deliver to</p>
            <p className="text-white text-sm font-semibold">Bangladesh</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden flex-1 lg:flex items-center">
          <Select>
            <SelectTrigger className="focus-visible:ring-0 bg-gray-200 rounded-none">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent side="bottom" className="rounded-none mt-11">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="electronics">Electronics</SelectItem>
              <SelectItem value="fashions">Fashions</SelectItem>
              <SelectItem value="home">Home</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex-1 bg-white">
            <Input
              className="rounded-none ring-0 focus-visible:border-none focus-visible:ring-0 focus-visible:outline-none"
              placeholder="Search Product, Brands and more"
            />
          </div>
          <Button className="rounded-none bg-amber-500 hover:bg-amber-500">
            <SearchIcon className="size-4 text-white" />
          </Button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex flex-col hover:border border-white p-2">
              <p className="text-xs text-muted-foreground">Hello, sign in</p>
              <div className="whitespace-nowrap flex items-center gap-x-2 text-white text-sm font-semibold">
                Account & List
                <ChevronDown className="size-4 text-white" />
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="rounded-none">
            <DropdownMenuItem>
              Sign in
            </DropdownMenuItem>
            <DropdownMenuItem>
              Sign up
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex flex-col p-2 hover:border border-white">
          <p className="text-muted-foreground text-xs">Return</p>
          <p className="text-white text-sm font-semibold whitespace-nowrap">
            & Orders
          </p>
        </div>

        {/* Cart Icon */}
      <div className="px-2 py-3 hover:border border-white flex items-center gap-x-1.5">
          <div className="relative">
            <ShoppingCart className="size-4 text-white" />
            <div className="absolute -top-3 left-1 text-xs text-white flex items-center justify-center bg-amber-500 size-4 rounded-full">
              0
            </div>
          </div>
          <p className="text-sm font-semibold text-white">
            Cart
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
