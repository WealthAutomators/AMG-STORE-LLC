"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { categoryNavLinks, navigationLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/navbar/search-bar";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  return (
    <header className="bg-background">
      <div className="border-b border-border bg-primary text-primary-foreground">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-[11px] uppercase tracking-[0.16em]">
          <p>Free standard shipping on orders over $75</p>
          <p className="hidden sm:block">
            {company.address.city}, {company.address.state}
          </p>
          <a href={`mailto:${company.email}`} className="hidden md:inline hover:underline">
            {company.email}
          </a>
        </Container>
      </div>

      <Container>
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,520px)_minmax(0,1fr)] lg:gap-8 lg:py-5">
          <Link href="/" className="shrink-0 justify-self-start">
            <Image
              src="/logo/logo.svg"
              alt={company.name}
              width={240}
              height={40}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <div className="hidden justify-self-stretch lg:block">
            <SearchBar />
          </div>

          <div className="col-start-3 flex items-center justify-end gap-0.5">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 lg:hidden"
              onClick={() => {
                setMobileSearchOpen((open) => !open);
                setMobileOpen(false);
              }}
              aria-label={mobileSearchOpen ? "Close search" : "Open search"}
            >
              <Search className="h-5 w-5" />
            </Button>

            <Button variant="ghost" size="icon" asChild className="hidden h-10 w-10 sm:inline-flex">
              <Link href="/profile" aria-label="Account">
                <User className="h-5 w-5" />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild className="relative h-10 w-10">
              <Link href="/wishlist" aria-label="Wishlist">
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-sm bg-accent px-0.5 text-[10px] font-semibold text-accent-foreground">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild className="relative h-10 w-10">
              <Link href="/cart" aria-label="Cart">
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-sm bg-primary px-0.5 text-[10px] font-semibold text-primary-foreground">
                    {itemCount}
                  </span>
                )}
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 lg:hidden"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setMobileSearchOpen(false);
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </Container>

      <nav className="hidden border-y border-border bg-white lg:block" aria-label="Departments">
        <Container>
          <ul className="flex items-center justify-between gap-2 overflow-x-auto py-3">
            {categoryNavLinks.map((link) => (
              <li key={link.href} className="shrink-0">
                <Link
                  href={link.href}
                  className="text-[12px] font-medium uppercase tracking-[0.16em] text-foreground/70 transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {mobileSearchOpen && (
        <div className="border-t border-border bg-white px-4 py-3 lg:hidden">
          <SearchBar />
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-border bg-white lg:hidden">
          <Container className="py-4">
            <ul className="space-y-1">
              {navigationLinks.map((link) => (
                <li
                  key={link.href}
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="block py-2 text-sm font-medium uppercase tracking-[0.12em]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="mb-2 ml-3 space-y-1 border-l border-border pl-3">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={cn(
                              "block py-1.5 text-sm text-muted-foreground hover:text-primary",
                              activeDropdown === link.label && "text-foreground"
                            )}
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href="/profile"
                  className="block py-2 text-sm font-medium uppercase tracking-[0.12em]"
                  onClick={() => setMobileOpen(false)}
                >
                  Account
                </Link>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
