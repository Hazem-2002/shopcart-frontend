import React, { useState, useRef } from "react";
import { useDispatch } from "react-redux";

// Icons
import { Camera, BadgeCheck, BadgeAlert, UserRound } from "lucide-react";

// Components
import { IconButton, CircularProgress } from "@mui/material";

// Thunks
import { updateCurrentUser } from "../../../../features/auth/thunks/updateCurrentUser";

// toast
import { toast } from "react-toastify";

const Avatar = ({ user }) => {
  const dispatch = useDispatch();
  const [previewImage, setPreviewImage] = useState(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef(null);

  const onEditImage = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (file && file.size > 5 * 1024 * 1024) {
      toast.error("Maximum file size is 5MB. Please choose a smaller image.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setPreviewImage(previewUrl);
    setIsUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append("profileImage", file);

      await dispatch(updateCurrentUser(formData)).unwrap();
    } catch (error) {
      console.log(
        error.message ||
          "An error occurred while updating the profile picture.",
      );
    } finally {
      URL.revokeObjectURL(previewUrl);
      setPreviewImage(null);
      setIsUploadingImage(false);
      event.target.value = "";
    }
  };

  return (
    <div className="relative size-24 shrink-0 rounded-full bg-bg-surface p-1 shadow ring-1 ring-primary/15 sm:size-28">
      <div className="relative flex size-full items-center justify-center overflow-hidden rounded-full bg-bg-card dark:border-2 dark:border-primary">
        {previewImage || user?.image?.image_url ? (
          <img
            src={previewImage || user.image.image_url}
            alt={user.name || "Profile"}
            className={`size-full object-cover`}
          />
        ) : (
          <UserRound className="size-10 text-primary sm:size-12" />
        )}

        {/* Upload Overlay */}
        {isUploadingImage && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <CircularProgress className="!size-7 !text-white" />
          </div>
        )}
      </div>

      {/* Edit Image Button */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onEditImage}
        disabled={isUploadingImage}
      />

      <IconButton
        aria-label="Change profile picture"
        disabled={isUploadingImage}
        onClick={() => fileInputRef.current?.click()}
        className="!absolute !bottom-1 !left-0 !flex !size-7 !rounded-full !border-[3px] !border-bg-surface !bg-primary !p-0 !text-white !shadow hover:!bg-primary-hover sm:!size-8"
      >
        <Camera className="size-3.5 sm:size-4" />
      </IconButton>

      {/* Email Verification Badge */}
      <span
        className={`absolute bottom-1 right-0 flex size-6 items-center justify-center shadow rounded-full bg-bg-surface sm:size-7 ${
          user?.isEmailVerified ? "text-success" : "text-warning"
        }`}
        title={user?.isEmailVerified ? "Verified email" : "Email not verified"}
      >
        {user?.isEmailVerified ? (
          <BadgeCheck className="size-3.5 sm:size-4" />
        ) : (
          <BadgeAlert className="size-3.5 sm:size-4" />
        )}
      </span>
    </div>
  );
};

export default React.memo(Avatar);
