import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

// MUI
import { Collapse, IconButton } from "@mui/material";

// Icons
import { Pencil } from "lucide-react";

// Components
import Cover from "./Cover";
import Avatar from "./Avatar";
import Button from "../../../../components/UI/Button";
import UserInformation from "./UserInformation";
import EditProfileForm from "./EditProfileForm";
import EmailInputModal from "./EmailInputModal";
import EmailVerificationModal from "./EmailVerificationModal";

// MediaQuery
import { useMediaQuery } from "@mui/material";

// Thunks
import { sendVerificationEmail } from "../../../../features/auth/thunks/sendVerificationEmail";

// Toast
import { toast } from "react-toastify";

const ProfileHeader = ({ onUpdateProfile }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [contentMode, setContentMode] = useState("info");
  const [contentOpen, setContentOpen] = useState(true);
  const [nextMode, setNextMode] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [emailInputModal, setEmailInputModal] = useState(false);
  const [emailVarificationModal, setEmailVarificationModal] = useState(false);

  const sendEmailVerificationCodeHandler = async (email) => {
    try {
      await dispatch(sendVerificationEmail(email)).unwrap();

      toast.success("Verification code have been sent to your email!");

      setEmailInputModal(false);
      setEmailVarificationModal(true);
    } catch (error) {
      toast.error(error.message || "Failed to send verification email");
    }
  };

  const openEmailInputModalHandler = (open = true) => {
    setEmailInputModal(open);
  };

  // Switch content after the current collapse animation finishes
  const handleContentTransition = (mode) => {
    if (isTransitioning || contentMode === mode) return;

    setNextMode(mode);
    setIsTransitioning(true);
    setContentOpen(false);
  };

  const handleCollapseExited = () => {
    if (!nextMode) return;

    setContentMode(nextMode);
    setNextMode(null);
    setContentOpen(true);
    setIsTransitioning(false);
  };

  const handleSubmitEdit = async (data) => {
    if (!onUpdateProfile) return;

    try {
      await onUpdateProfile(data);
      handleContentTransition("info");
    } catch (error) {
      console.log(error.message);
      // Keep the edit form open if updating fails.
    }
  };

  const isSmallScreen = useMediaQuery("(max-width: 640px)");

  return (
    <section className="overflow-hidden border border-border rounded-2xl bg-bg-surface shadow sm:rounded-3xl">
      {/* Cover */}
      <Cover />

      {/* Profile Content */}
      <div className="px-3 pb-5 min-[360px]:px-3.5 min-[375px]:px-4 min-[375px]:pb-6 sm:px-6 sm:pb-7">
        {/* Avatar & Edit Action */}
        <div className="-mt-10 mb-4 flex items-end justify-between gap-2 min-[360px]:-mt-11 min-[375px]:-mt-12 min-[375px]:mb-5 sm:-mt-14 sm:mb-6">
          <Avatar user={user} />

          {contentMode === "info" && !isTransitioning ? (
            !isSmallScreen ? (
              <Button
                type="button"
                variant="outlined"
                size="auto"
                onClick={() => handleContentTransition("edit")}
                startIcon={<Pencil className="!size-3 !min-w-0 sm:!size-4" />}
              >
                Edit Profile
              </Button>
            ) : (
              <IconButton
                onClick={() => handleContentTransition("edit")}
                aria-label="Edit Profile"
                size="small"
                className="!size-8 min-[375px]:!size-9 !text-text-secondary hover:!text-primary"
              >
                <Pencil className="!size-3 min-[375px]:!size-[16px]" />
              </IconButton>
            )
          ) : null}
        </div>

        {/* Animated Content */}
        <Collapse
          in={contentOpen}
          timeout={300}
          easing={{
            enter: "cubic-bezier(0.22, 1, 0.36, 1)",
            exit: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          onExited={handleCollapseExited}
        >
          <div className="will-change-[height]">
            {contentMode === "info" ? (
              <UserInformation
                user={user}
                openEmailInputModalHandler={openEmailInputModalHandler}
              />
            ) : (
              <EditProfileForm
                user={user}
                onCancel={() => handleContentTransition("info")}
                onSubmit={handleSubmitEdit}
              />
            )}
          </div>
        </Collapse>
      </div>

      {/* Email Modals */}
      <EmailInputModal
        open={emailInputModal}
        onClose={() => setEmailInputModal(false)}
        sendEmailVerificationCodeHandler={sendEmailVerificationCodeHandler}
      />

      <EmailVerificationModal
        open={emailVarificationModal}
        onClose={() => setEmailVarificationModal(false)}
      />
    </section>
  );
};

export default React.memo(ProfileHeader);
