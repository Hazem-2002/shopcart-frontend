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
        timeout={350}
        easing={{
          enter: "cubic-bezier(0.22, 1, 0.36, 1)",
          exit: "cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        onEntered={handleCollapseEntered}
        onExited={handleCollapseExited}
      >
        <div className="border-t border-border p-3 min-[375px]:p-4 sm:p-6">
          <ChangePasswordForm onCancel={handleCancel} />
        </div>
      </Collapse>
    </section>
  );
};

export default React.memo(ChangePassword);
