import SvgLogo from "../../icons/Logo";
import { requestPasswordReset } from "../../auth-client";
import { useState } from "react";
import {
  useForm,
  type SubmitHandler,
  type SubmitErrorHandler,
} from "react-hook-form";

function ForgotPassword() {
  const [successMessage, setSuccessMessage] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<{
    email: string;
  }>({
    defaultValues: {
      email: "",
    },
  });

  const onSubmit: SubmitHandler<{
    email: string;
  }> = async ({ email }) => {
    const { data, error } = await requestPasswordReset({
      email: email,
      redirectTo: `${window.location.origin}/reset-password`,
    });
    console.log({ data, error });
    if (data?.status) {
      setSuccessMessage(`${data.message} or spam folder`);
    }
    if (error?.code === "VALIDATION_ERROR") {
      setSuccessMessage("");
      setError("email", { type: "manual", message: "Invalid email address" });
    }
  };

  const onError: SubmitErrorHandler<{
    email: string;
  }> = async (errors) => {
    setSuccessMessage("");
    setError("email", { type: "manual", message: errors.email?.message });
  };

  return (
    <div className="flex h-screen items-center justify-center bg-[#F3F5F8] px-[16px] py-[10px] dark:bg-[#2B303B]">
      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className="flex w-full flex-col gap-[16px] rounded-[12px] bg-white px-[16px] py-[40px] sm:py-[48px] sm:max-lg:max-w-[522px] sm:max-lg:px-[32px] lg:max-w-[540px] lg:px-[48px] dark:bg-[#0E121B]"
      >
        <div className="flex w-full items-center justify-center">
          {/* <img src={logoUrl} alt="notes" /> */}
          <SvgLogo className="h-[28px] w-[95px] fill-[#0E121B] dark:fill-[#FFFFFF]" />
        </div>
        <div className="flex flex-col gap-[8px] text-center">
          <p className="font-inter text-[24px]/[120%] font-bold tracking-[-0.5px] dark:text-white">
            Forgotten your password?
          </p>
          <p className="font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]">
            Enter your email below, and we’ll send you a link to reset it.
          </p>
        </div>
        <div className="flex flex-col gap-[16px] pt-[24px]">
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="email"
              className="h-[17px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] dark:text-white"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="email@example.com"
              {...register("email", {
                required: "Please enter valid email address",
              })}
              className="h-[42px] rounded-[8px] border border-[#CACFD8] px-[16px] py-[12px] font-inter text-[14px]/[130%] tracking-[-0.2px] placeholder:font-inter placeholder:text-[14px]/[130%] placeholder:tracking-[-0.2px] hover:bg-[#F5F7FA] dark:border-[#525866] dark:text-white dark:placeholder:text-[#525866] dark:hover:bg-[#232530]"
            />
            {errors.email && (
              <p className="ml-[10px] text-xs text-red-600">
                {errors.email?.message}
              </p>
            )}
            {successMessage && (
              <p className="ml-[10px] text-xs text-green-500">
                {successMessage}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="h-[44px] rounded-[8px] bg-[#335CFF] font-inter text-[16px]/[120%] font-semibold tracking-[-0.3px] text-white hover:bg-[#2547D0] active:bg-[#335CFF]"
          >
            Send Reset Link
          </button>
        </div>
      </form>
    </div>
  );
}

export default ForgotPassword;
