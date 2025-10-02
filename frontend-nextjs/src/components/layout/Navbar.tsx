import { Coins, LogIn } from "lucide-react";
import Link from "next/link";
import { NavLinks } from "../my-ui/NavLinks";
import { Button } from "../ui/button";

export default function Navbar() {
  return (
    <header className="flex justify-between items-center w-full p-2 px-4 mx-auto bg-gray-200">
      <h1 className="text-md sm:text-lg md:text-xl lg:text-2xl font-bold flex items-center gap-2">
        <Coins /> Expense Tracker
      </h1>
      <nav className="mr-12">
        <NavLinks />
      </nav>
      <Link href={"/login"}>
        <Button className="cursor-pointer">
          Login <LogIn />
        </Button>
      </Link>
    </header>
  );
}
