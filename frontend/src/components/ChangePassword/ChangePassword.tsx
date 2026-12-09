import { Link } from "react-router";
import SvgIconArrowLeft from "../../icons/IconArrowLeft";
import SvgIconInfo from "../../icons/IconInfo";
import { changePassword, useSession } from "../../auth-client";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState } from "react";

function ChangePassword() {
  const { data: session } = useSession();
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<{
    email: string;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }>({
    defaultValues: {
      email: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<{
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }> = async ({ currentPassword, newPassword, confirmPassword }) => {
    if (currentPassword === "") {
      setError("currentPassword", {
        type: "manual",
        message: "Please enter a password",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("confirmPassword", {
        type: "manual",
        message: "Password do not match",
      });
      return;
    }
    if (newPassword === currentPassword) {
      setError("confirmPassword", {
        type: "manual",
        message: "Password cannot be previous one",
      });
      return;
    }

    const { error } = await changePassword({
      newPassword, // required, The new password to set
      currentPassword, // required, The current user password
      revokeOtherSessions: true, // When set to true, all other active sessions for this user will be invalidated
    });

    if (error) {
      setError("currentPassword", { type: "manual", message: error.message });
    } else {
      setSuccessMessage("Password change successful");
    }
  };

  if (session) {
    setValue("email", session?.user.email);
  }

  return (
    <div className="px-[16px] pt-[24px] sm:max-lg:px-[32px] lg:max-w-[528px] lg:p-[0px]">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-[20px] lg:gap-[24px] dark:gap-[24px]"
      >
        <div className="flex flex-col gap-[12px]">
          <Link
            to="/settings"
            className="flex items-center gap-[8px] lg:hidden"
          >
            {/* <img src={leftArrowIconUrl} alt="" /> */}
            <SvgIconArrowLeft className="size-[24px] fill-black dark:fill-[#CACFD8]" />
            <div className="items-center font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]">
              Settings
            </div>
          </Link>
          <div className="">
            <p className="font-inter text-[24px]/[120%] font-bold tracking-[-0.5px] text-[#0E121B] dark:text-[#FFFFFF]">
              Change Password
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[24px]">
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
                className="h-[42px] rounded-[8px] border border-[#CACFD8] px-[16px] py-[12px] placeholder:font-inter placeholder:text-[14px]/[130%] placeholder:tracking-[-0.2px] hover:bg-[#F5F7FA] dark:border-[#525866] dark:text-white dark:placeholder:text-[#525866] dark:hover:bg-[#232530]"
                autoComplete="email"
                disabled
                {...register("email")}
              />
              {/* {errors.email && (
              <p className="ml-[10px] text-xs text-red-600">
                {errors.email?.message}
              </p>
            )} */}
            </div>
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="confirm-new-password"
                className="h-[17px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] dark:text-white"
              >
                Old Password
              </label>
              <input
                type="password"
                id="confirm-new-password"
                className="h-[44px] rounded-[8px] border border-[#CACFD8] px-[16px] py-[12px] hover:bg-[#F5F7FA] dark:border-[#525866] dark:text-white dark:hover:bg-[#232530]"
                {...register("currentPassword")}
                autoComplete="current-password"
              />
              {errors.currentPassword && (
                <p className="ml-[10px] text-xs text-red-600">
                  {errors.currentPassword?.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="new-password"
                className="h-[17px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] dark:text-white"
              >
                New Password
              </label>
              <input
                type="password"
                id="new-password"
                className="h-[42px] rounded-[8px] border border-[#CACFD8] px-[16px] py-[12px] placeholder:font-inter placeholder:text-[14px]/[130%] placeholder:tracking-[-0.2px] hover:bg-[#F5F7FA] dark:border-[#525866] dark:text-white dark:placeholder:text-[#525866] dark:hover:bg-[#232530]"
                autoComplete="new-password"
                {...register("newPassword")}
              />
              <div className="flex items-center gap-[8px]">
                {/* <img src={infoIconUrl} alt="" className="size-[16px]" /> */}
                <SvgIconInfo className="size-[16px] stroke-[#525866] dark:stroke-[#99A0AE]" />
                <p className="font-inter text-[12px]/[140%] font-normal tracking-[0px] dark:text-[#99A0AE]">
                  At least 8 characters
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="confirm-new-password"
                className="h-[17px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] dark:text-white"
              >
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirm-new-password"
                className="h-[44px] rounded-[8px] border border-[#CACFD8] px-[16px] py-[12px] hover:bg-[#F5F7FA] dark:border-[#525866] dark:text-white dark:hover:bg-[#232530]"
                autoComplete="confirm-password"
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="ml-[10px] text-xs text-red-600">
                  {errors.confirmPassword?.message}
                </p>
              )}
              {successMessage && (
                <p className="ml-[10px] text-xs text-green-400">
                  {successMessage}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-[8px] bg-[#335CFF] px-[16px] py-[12px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] text-[#FFFFFF] hover:bg-[#2547D0] active:bg-[#335CFF]"
          >
            Save Password
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChangePassword;
