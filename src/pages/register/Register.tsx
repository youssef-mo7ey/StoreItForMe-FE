import { useEffect, useState } from "react";
import Stepper from "../../components/Stepper";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import toast from "react-hot-toast";
import Logo from "../../assets/logos/Logo.png";
import { useAuth } from "../../hooks/useAuth";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  firstNameContact: string;
  lastNameContact: string;
  emailContact: string;
  password: string;
  confirmPassword?: string;
  phone?: string;
  phoneContact?: string;
  agreedTerms: boolean;
  marketingConsent: boolean;
};

const personalInfoSchema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  password: yup
    .string()
    .min(3, "Password must be at least 3 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),
});

const contactInfoSchema = yup.object({
  firstNameContact: yup.string().required("Contact first name is required"),
  lastNameContact: yup.string().required("Contact last name is required"),
  emailContact: yup
    .string()
    .email("Invalid email")
    .required("Contact email is required")
    .notOneOf([yup.ref("email")], "Contact email must differ from your email"),
  phoneContact: yup
    .string()
    .required("Contact phone number is required")
    .notOneOf([yup.ref("phone")], "Contact phone must differ from your phone"),
});

const confirmationSchema = yup.object({
  agreedTerms: yup
    .boolean()
    .oneOf([true], "You must agree to the Terms and Conditions"),
  marketingConsent: yup.boolean(),
});

// Combined full schema for final submit validation
const fullSchema = personalInfoSchema.concat(contactInfoSchema).concat(confirmationSchema);

const Register = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useAuth();
  const isLogin = location.pathname === "/auth/login";

  const [step, setStep] = useState(0);
  const steps = ["Personal Info", "Contact Info", "Confirmation"];

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { isSubmitting },
  } = useForm<FormData>({
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      firstNameContact: "",
      lastNameContact: "",
      emailContact: "",
      password: "",
      confirmPassword: "",
      phone: "",
      phoneContact: "",
      agreedTerms: false,
      marketingConsent: false,
    },
  });

  // watch all fields to re-validate when user types
  const watchAll = watch();

  // local state to control whether the current step is valid
  const [isStepValid, setIsStepValid] = useState(false);

  // determine schema for current step
  const getCurrentSchema = () => {
    if (step === 0) return personalInfoSchema;
    if (step === 1) return contactInfoSchema;
    return confirmationSchema;
  };

  // validate only the current step's fields and set isStepValid
  useEffect(() => {
    let mounted = true;
    const validate = async () => {
      const schema = getCurrentSchema();
      // pick only keys of schema.fields
      const fields = Object.keys(schema.fields);
      const allValues = getValues();
      const subset = fields.reduce<Record<string, any>>((acc, k) => {
        acc[k] = (allValues as any)[k];
        // for ref fields (like password used by confirmPassword) ensure subset includes password if needed
        if ((schema.fields as any)[k] && (schema.fields as any)[k]._deps) {
          // no-op; but we already included allValues[k] above; password is included if in personal schema
        }
        return acc;
      }, {});
      try {
        await schema.validate(subset, { abortEarly: false, context: allValues });
        if (mounted) setIsStepValid(true);
      } catch (err) {
        if (mounted) setIsStepValid(false);
      }
    };

    validate();
    return () => {
      mounted = false;
    };
    // re-run when step changes or any watched field changes
    // watchAll is a full object that changes each keystroke — that's intended to revalidate live
  }, [step, watchAll, getValues]);

  const handleNext = () => {
    if (!isStepValid) return;
    setStep((p) => Math.min(p + 1, steps.length - 1));
  };

  const prevStep = () => setStep((p) => Math.max(p - 1, 0));

  const refactorUserData = (data: FormData) => ({
    name: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    email: data.email,
    password: data.password,
    agreedTerms: data.agreedTerms,
    marketingConsent: data.marketingConsent,
    role: "STUDENT",
    collaborators: [
      {
        firstName: data.firstNameContact,
        lastName: data.lastNameContact,
        email: data.emailContact,
        phone: data.phoneContact,
        role: "PARENT",
      },
    ],
  });

  // Final submit: validate whole form against combined schema then submit
  const onSubmit = async (data: FormData) => {
    try {
      // validate full schema (will throw if invalid)
      await fullSchema.validate(data, { abortEarly: false });
      const formattedData = refactorUserData(data);
      console.log("Submitting data:", formattedData);
      await auth.register(formattedData);
      toast.success("Registration successful!");
      navigate("/auth/login");
    } catch (err: any) {
      // show first validation message or server error
      if (err.name === "ValidationError") {
        const first = err.errors?.[0] || "Please fix validation errors";
        toast.error(first);
      } else {
        const message = err.response?.data?.message || err.message || "Something went wrong";
        toast.error(message);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50">
      <Stepper steps={steps} currentStep={step} showPromo={false} />

      <div className="flex flex-col md:flex-row w-full min-h-screen">
        {/* Left Panel */}
        <div className="md:w-1/2 flex flex-col items-center justify-center bg-[#f5f8ff] p-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <img src={Logo} alt="Logo" className="w-16 md:w-20" />
            <h2 className="text-2xl font-bold text-[#5673e0]">StoreIt4Me</h2>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#5673e0]">
              Stress-free
            </h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-700 capitalize">
              Student storage and moving
            </h3>
            <p className="text-gray-500 text-lg max-w-md">
              Sign up in minutes and we’ll handle the rest.
            </p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="md:w-1/2 flex flex-col items-center justify-center p-8">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => navigate("/auth/login")}
              className={`px-6 py-2 rounded-t-md font-semibold transition-colors ${
                isLogin
                  ? "bg-[#5673e0] text-white shadow-md"
                  : "bg-white text-[#5673e0] border border-[#5673e0] hover:bg-gray-100"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/auth/register")}
              className={`px-6 py-2 rounded-t-md font-semibold transition-colors ${
                !isLogin
                  ? "bg-[#5673e0] text-white shadow-md"
                  : "bg-white text-[#5673e0] border border-[#5673e0] hover:bg-gray-100"
              }`}
            >
              Sign Up
            </button>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">{steps[step]}</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="w-3/4 flex flex-col gap-4">
            {step === 0 && (
              <>
                <h2>Add Personal Information</h2>
                <div className="flex gap-2 w-full">
                  <input
                    type="text"
                    placeholder="First Name"
                    className={`border rounded-md p-3 focus:outline-none w-full focus:ring-2 focus:ring-[#5673e0] ${
                      // we are not populating react-hook-form errors automatically here
                      // preserve original classes
                      "border-gray-300"
                    }`}
                    {...register("firstName")}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className={`border rounded-md p-3 focus:outline-none w-full focus:ring-2 focus:ring-[#5673e0] ${
                      "border-gray-300"
                    }`}
                    {...register("lastName")}
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email"
                  className={`border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#5673e0] ${
                    "border-gray-300"
                  }`}
                  {...register("email")}
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#5673e0]"
                  {...register("phone")}
                />
                <input
                  type="password"
                  placeholder="Password"
                  className={`border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#5673e0] ${
                    "border-gray-300"
                  }`}
                  {...register("password")}
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#5673e0]"
                  {...register("confirmPassword")}
                />
              </>
            )}

            {step === 1 && (
              <>
                <h2>Add Contact Information</h2>
                <div className="flex gap-2 w-full">
                  <input
                    type="text"
                    placeholder="First Name"
                    className={`border rounded-md p-3 focus:outline-none w-full focus:ring-2 focus:ring-[#5673e0] ${
                      "border-gray-300"
                    }`}
                    {...register("firstNameContact")}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className={`border rounded-md p-3 focus:outline-none w-full focus:ring-2 focus:ring-[#5673e0] ${
                      "border-gray-300"
                    }`}
                    {...register("lastNameContact")}
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email"
                  className={`border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#5673e0] ${
                    "border-gray-300"
                  }`}
                  {...register("emailContact")}
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#5673e0]"
                  {...register("phoneContact")}
                />
              </>
            )}

            {step === 2 && (
              <div className="">
                <div className="app-card">
                  <div className=" mb-4 flex text-gray-500 justify-between">
                    <span className="font-bold text-black">Name:</span>{" "}
                    {watch("firstName") + " " + watch("lastName")}
                  </div>
                  <div className=" mb-4 flex text-gray-500 justify-between">
                    <span className="font-bold text-black">Email:</span>{" "}
                    {watch("email")}
                  </div>
                  <div className=" mb-4 flex text-gray-500 justify-between">
                    <span className="font-bold text-black">Phone Number:</span>{" "}
                    {watch("phone")}
                  </div>
                  <div className=" mb-4 flex text-gray-500 justify-between">
                    <span className="font-bold text-black">Contact Name:</span>{" "}
                    {watch("firstNameContact") + " " + watch("lastNameContact")}
                  </div>
                  <div className=" mb-4 flex text-gray-500 justify-between">
                    <span className="font-bold text-black">Contact Email:</span>{" "}
                    {watch("emailContact")}
                  </div>
                  <div className=" mb-4 flex text-gray-500 justify-between">
                    <span className="font-bold text-black">
                      Contact Phone Number:
                    </span>{" "}
                    {watch("phoneContact")}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <label className="flex items-center gap-2 text-gray-700">
                    <input
                      type="checkbox"
                      {...register("agreedTerms")}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span>I agree to the Terms and Conditions</span>
                  </label>

                  <label className="flex items-center gap-2 text-gray-700">
                    <input
                      type="checkbox"
                      {...register("marketingConsent")}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span>I want to receive marketing updates</span>
                  </label>
                </div>
              </div>
            )}
          </form>

          {/* Navigation Buttons */}
          <div className="w-3/4 flex justify-between mt-6">
            <button
              type="button"
              onClick={prevStep}
              disabled={step === 0}
              className={`px-6 py-3 cursor-pointer rounded-md text-white transition ${
                step === 0
                  ? "bg-[#8ba7f8] cursor-not-allowed"
                  : "bg-[#5673e0] hover:bg-[#435ecf]"
              }`}
            >
              Back
            </button>

            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!isStepValid}
                className={`px-6 py-3 bg-[#5673e0] cursor-pointer text-white rounded-md disabled:bg-[#8ba7f8] disabled:cursor-not-allowed hover:bg-[#435ecf] transition`}
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                className="px-6 py-3 bg-[#5673e0] cursor-pointer text-white rounded-md disabled:bg-[#8ba7f8] disabled:cursor-not-allowed hover:bg-[#435ecf] transition"
              >
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
