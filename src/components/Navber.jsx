"use client";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Avatar, Button } from "@heroui/react";

const Navbar = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <nav className="mx-3 mt-4 bg-white px-5 py-3 shadow-md">
      <div className="grid grid-cols-3 items-center">
        {/* Left Navigation */}
        <div className="flex items-center gap-7 text-sm">
          <Link href="/" className="text-black hover:text-cyan-500">
            Home
          </Link>

          <Link href="/destinations" className="text-black hover:text-cyan-500">
            Destinations
          </Link>

          <Link href="/my-bookings" className="text-black hover:text-cyan-500">
            My Bookings
          </Link>

          <Link href="/admin" className="text-black hover:text-cyan-500">
            Admin
          </Link>
          <Link
            href="/add-destination"
            className="text-black hover:text-cyan-500"
          >
            Add Destination
          </Link>
        </div>

        {/* Center Logo */}
        <div className="text-center">
          <Link href="/" className="text-2xl font-bold text-cyan-600">
            Wanderlast
          </Link>
        </div>

        {/* Right Navigation */}
        <div className="flex items-center justify-end gap-7 text-sm">
          {/* <Link href="/profile" className="flex items-center gap-1">
            <UserRound size={16} />
            Profile
          </Link> */}
          {user ? (
            <>
              <span>
                <Avatar>
                  <Avatar.Image
                    referrerPolicy="no-referrer"
                    alt="John Doe"
                    src={user?.image}
                  />
                  <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                </Avatar>
              </span>
              <Button
                onClick={handleSignOut}
                variant="danger"
                className="rounded-none"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/signup">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
