import React, { useEffect } from "react";
import { useSelector } from "react-redux";

// Components
import ProfileHeader from "./Components/ProfileHeader/ProfileHeader";
import AddressBook from "./Components/AddressBook/AddressBook";
import ChangePassword from "./Components/ChangePassword/ChangePassword";
import AccountActions from "./Components/LogoutSection/LogoutSection";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  // Scroll to top when the page mounts
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="section-container space-y-5 sm:space-y-6 lg:space-y-7">
      <ProfileHeader user={user} />

      <AddressBook />

      <ChangePassword />

      <AccountActions />
    </div>
  );
};

export default React.memo(Profile);
