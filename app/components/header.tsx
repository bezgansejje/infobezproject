'use client'

import Image from "next/image";
import Link from "next/link";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button } from "@heroui/react";

const NAV_ITEMS = [
  { name: "Главная", href: "/" },
  { name: "О проекте", href: "/about" },
  { name: "Контакты", href: "/contact" },
  { name: "Защита XSS", href: "/xss-demo" },
  { name: "Защита CSRF", href: "/csrf-demo" },
];

export default function Header() {
  return (
    <Navbar 
      maxWidth="xl" 
      className="bg-white border-b border-gray-200 shadow-sm"
      classNames={{
        item: "data-[active=true]:text-blue-600 data-[active=true]:font-medium"
      }}
    >
      <NavbarBrand className="flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="Логотип"
          width={40}
          height={40}
          className="rounded-lg"
        />
        <p className="font-bold text-gray-800 text-lg">Bezgansejje</p>
      </NavbarBrand>

      <NavbarContent className="hidden sm:flex gap-8" justify="center">
        {NAV_ITEMS.map((item) => (
          <NavbarItem key={item.href}>
            <Link 
              href={item.href} 
              className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
            >
              {item.name}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
            Вход
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Button
            as={Link}
            href="/signup"
            color="primary"
            variant="solid"
            className="font-medium"
          >
            Регистрация
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}