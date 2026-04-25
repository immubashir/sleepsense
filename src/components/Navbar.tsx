"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showPopup, setShowPopup] = useState(false);

  const handleAvatarClick = () => {
    setShowPopup((prevState) => !prevState); // Toggle the pop-up visibility
  };

  const handleSignOut = () => {
    signOut(); // Sign the user out
    setShowPopup(false); // Close the pop-up when signing out
  };

  return (
    <nav className="absolute right-2 top-2 p-2 rounded-md bg-[#3c1753] text-white">
      <div className="relative">
        {session ? (
          // Avatar and Sign Out popup if the user is signed in
          <div
          onClick={handleAvatarClick} 
          className="flex items-center justify-center gap-2 cursor-pointer">
            <h1 
            className="text-sm">{session.user?.name}</h1>
            <img
              src={"images/default-avatar.png"} // Use user's image or a default image
              alt="User Avatar"
              className="w-8 h-8 rounded-xl cursor-pointer shadow"
              
            />
            {showPopup && (
              <div className="absolute right-0 top-9 p-2 bg-white text-black rounded-lg shadow-md">
                <button onClick={handleSignOut} className="text-sm">
                  <h1>Sign Out</h1>
                </button>
              </div>
            )}
          </div>
        ) : (
          // Show Sign In button if not signed in
          <button
            onClick={() => signIn("google")}
            className="px-4 py-2 text-sm bg-[#973fce] text-white rounded-lg cursor-pointer"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
