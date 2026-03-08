"use client"
import Link from "next/link";
import { NavigationMenu, NavigationMenuContent, NavigationMenuTrigger } from "../ui/navigation-menu";
import { NavigationMenuItem, NavigationMenuList } from "../ui/navigation-menu";
import { NavigationMenuLink } from "../ui/navigation-menu";
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { GiHamburgerMenu } from "react-icons/gi";


const Navbar = () => {
    return (
        <header className="py-4 shadow-lg ">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                {/* logo section */}
                <div>
                    <Link href="/" className="text-2xl font-bold text-green-500">Daily News</Link>
                </div>

                {/* desktop button */}
                <div>
                    <NavigationMenu className="hidden lg:flex">
                        <NavigationMenuList className="items-center ">
                            <NavigationMenuItem>

                                {/* menubar */}
                                <NavigationMenuLink href="/news" className="hover:text-green-400 font-semibold">News</NavigationMenuLink>
                            </NavigationMenuItem>

                            {/* menubar dropdown */}
                            <NavigationMenuItem>
                                <NavigationMenuTrigger>
                                    <NavigationMenuLink className="hover:text-green-400 font-semibold">Services</NavigationMenuLink>
                                </NavigationMenuTrigger>
                                <NavigationMenuContent >
                                    <ul>
                                        <li>
                                            <NavigationMenuLink href="/service/web">Web Devlopment</NavigationMenuLink>
                                        </li>
                                        <li>
                                            <NavigationMenuLink href="/service/apps">Mobail Apps</NavigationMenuLink>
                                        </li>
                                        <li>
                                            <NavigationMenuLink href="/service/seo">SEO Optimaize</NavigationMenuLink>
                                        </li>
                                    </ul>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuLink href="/about" className="hover:text-green-400 font-semibold">About</NavigationMenuLink>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuLink href="/contact" className="hover:text-green-400 font-semibold">Contact</NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* color switcher */}
                <div className="flex gap-4 items-center justify-center hidden lg:flex">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold">Dark mood</span>
                        <Switch />
                    </div>
                    <Button variant="default"
                        className="hover:text-green-400">Login</Button>
                </div>

                {/* mobaile hamber menu */}
                <div className="lg:hidden">
                    <Button variant={"outline"}  >
                        <GiHamburgerMenu />
                    </Button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar