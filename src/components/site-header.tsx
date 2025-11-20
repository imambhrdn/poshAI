import Link from "next/link";
import { UserProfile } from "@/components/auth/user-profile";
import { ModeToggle } from "./ui/mode-toggle";
import { Button } from "./ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { Bot, Heart, FileText, HelpCircle, Users, Image } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
              <Heart className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">
              PoshAI
            </span>
          </Link>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Features</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    <div className="grid gap-1">
                      <NavigationMenuLink asChild>
                        <Link
                          href="/dashboard"
                          className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                        >
                          <Image className="h-5 w-5" />
                          <div>
                            <div className="font-medium">Create Plushie</div>
                            <div className="text-sm text-muted-foreground">Transform your photos</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/gallery"
                          className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                        >
                          <Image className="h-5 w-5" />
                          <div>
                            <div className="font-medium">My Gallery</div>
                            <div className="text-sm text-muted-foreground">Manage your creations</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid gap-3 p-6 w-[400px]">
                    <div className="grid gap-1">
                      <NavigationMenuLink asChild>
                        <Link
                          href="/docs"
                          className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                        >
                          <FileText className="h-5 w-5" />
                          <div>
                            <div className="font-medium">Documentation</div>
                            <div className="text-sm text-muted-foreground">Learn how to use PoshAI</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link
                          href="/faq"
                          className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                        >
                          <HelpCircle className="h-5 w-5" />
                          <div>
                            <div className="font-medium">FAQ</div>
                            <div className="text-sm text-muted-foreground">Find answers quickly</div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/pricing" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    Pricing
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/contact" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                    Contact
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-4">
            <Button asChild variant="outline" size="sm" className="hidden sm:flex">
              <Link href="/dashboard">
                Get Started
              </Link>
            </Button>
            <UserProfile />
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
