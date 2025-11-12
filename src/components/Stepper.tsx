import { Flame } from "lucide-react";

interface StepperProps {
  steps: string[];
  currentStep: number; // 0-based index
  onNext?: () => void;
  onBack?: () => void;
  showPromo?: boolean;
}

const Stepper = ({
  steps,
  currentStep,
  showPromo = false,
}: StepperProps) => {
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto border-b-2 border-gray-200 p-4">
      {/* Step info */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-gray-600">
          Step {currentStep + 1} of {steps.length}
        </span>
        <span className="text-sm font-semibold text-gray-800">
          {steps[currentStep]}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-[#5673e0] h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Optional Promo Section */}
      {showPromo && (
        <div className="mt-4 text-center bg-gray-50 border border-gray-200 p-3 rounded-md text-sm flex items-center justify-center gap-1">
          <Flame size={16} className="text-[#8ba7f8]" />
          <p className="text-gray-600">
            Sign up today and save big —{" "}
            <span className="text-[#5673e0] font-semibold">20% off</span> all prices
            until <span className="font-medium">Nov 14, 2025</span>!
          </p>
        </div>
      )}
    </div>
  );
};

export default Stepper;
