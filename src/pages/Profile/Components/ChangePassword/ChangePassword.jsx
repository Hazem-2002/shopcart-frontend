import React, { useState } from "react";

// MUI
import { Collapse } from "@mui/material";

// Components
import ChangePasswordHeader from "./ChangePasswordHeader";
import ChangePasswordForm from "./ChangePasswordForm";

const ChangePassword = () => {
  const [contentOpen, setContentOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleStart = () => {
    if (isTransitioning || contentOpen) return;

    setIsTransitioning(true);
    setContentOpen(true);
  };

  const handleCancel = () => {
    if (isTransitioning || !contentOpen) return;

    setIsTransitioning(true);
    setContentOpen(false);
  };

  const handleCollapseEntered = () => {
    setIsTransitioning(false);
  };

  const handleCollapseExited = () => {
    setIsTransitioning(false);
  };

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-bg-surface shadow">
      {/* Header */}
      <ChangePasswordHeader
        isTransitioning={isTransitioning}
        contentOpen={contentOpen}
        onStart={handleStart}
      />

      {/* Form */}
      <Collapse
        in={contentOpen}
        timeout={300}
        onEntered={handleCollapseEntered}
        onExited={handleCollapseExited}
      >
        <div className="border-t border-border p-3 min-[375px]:p-4 sm:p-6 will-change-[height]">
          <ChangePasswordForm onCancel={handleCancel} />
        </div>
      </Collapse>
    </section>
  );
};

export default React.memo(ChangePassword);
