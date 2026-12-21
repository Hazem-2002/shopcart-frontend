import React, { useState } from "react";
import { Collapse } from "@mui/material";

// Icons
import { Check } from "lucide-react";

// Components
import EmailVerificationStep from "./Steps/EmailVerificationStep";
import VerifyOtpStep from "./Steps/VerifyOtpStep";
import NewPasswordStep from "./Steps/NewPasswordStep";

const steps = [
  { id: "email", component: EmailVerificationStep },
  { id: "otp", component: VerifyOtpStep },
  { id: "password", component: NewPasswordStep },
];

const ChangePasswordForm = ({ onCancel }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [contentOpen, setContentOpen] = useState(true);
  const [nextStep, setNextStep] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentStep = steps[activeStep];
  const StepComponent = currentStep.component;

  const handleStepTransition = (dir) => {
    let stepIndex = 0;

    if (dir == 1) {
      if (activeStep < steps.length - 1) {
        stepIndex = activeStep + 1;
      } else {
        onCancel();
      }
    } else {
      if (activeStep > 0) {
        stepIndex = activeStep - 1;
      } else {
        onCancel();
      }
    }

    if (isTransitioning || stepIndex === activeStep) return;
    if (stepIndex < 0 || stepIndex >= steps.length) return;
    if (stepIndex > activeStep + 1) return;

    setIsTransitioning(true);
    setNextStep(stepIndex);
    setContentOpen(false);
  };

  const handleCollapseExited = () => {
    if (nextStep !== null) {
      setActiveStep(nextStep);
      setNextStep(null);
      setContentOpen(true);
    }

    setIsTransitioning(false);
  };

  const handleCollapseEntered = () => {
    setIsTransitioning(false);
  };

  return (
    <div className="flex flex-col">
      {/* Step Indicator */}
      <div className="flex w-full items-center justify-center">
        {steps.map((step, index) => {
          const isActive = activeStep === index;
          const isCompleted = activeStep > index;
          const isLast = index === steps.length - 1;

          return (
            <React.Fragment key={step.id}>
              {/* Step Number */}
              <div
                aria-label={`Step ${index + 1}`}
                aria-current={isActive ? "step" : undefined}
                className={`flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300 min-[375px]:size-9 sm:size-10 sm:text-sm ${
                  isCompleted
                    ? "border-primary bg-primary text-white"
                    : isActive
                      ? "border-primary bg-primary text-white shadow"
                      : "border-border bg-bg-main text-text-muted"
                }`}
              >
                {isCompleted ? (
                  <Check
                    className="size-3.5 min-[375px]:size-4 sm:size-[18px]"
                    strokeWidth={2.5}
                  />
                ) : (
                  index + 1
                )}
              </div>

              {/* Connector */}
              {!isLast && (
                <div className="mx-2 h-[2px] min-w-5 flex-1 overflow-hidden rounded-full bg-border min-[375px]:mx-3 sm:mx-4">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isCompleted ? "w-full bg-primary" : "w-0"
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Active Step */}
      <div className="pt-5 sm:pt-6">
        <Collapse
          in={contentOpen}
          timeout={300}
          easing={{
            enter: "cubic-bezier(0.22, 1, 0.36, 1)",
            exit: "cubic-bezier(0.4, 0, 0.2, 1)",
          }}
          onExited={handleCollapseExited}
          onEntered={handleCollapseEntered}
        >
          <div className="pt-1">
            <StepComponent handleStepTransition={handleStepTransition} />
          </div>
        </Collapse>
      </div>
    </div>
  );
};

export default React.memo(ChangePasswordForm);
