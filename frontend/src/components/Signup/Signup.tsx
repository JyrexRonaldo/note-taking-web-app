import SvgLogo from "../../icons/Logo";
import SvgIconInfo from "../../icons/IconInfo";
import SvgIconGoogle from "../../icons/IconGoogle";
import { Link, useNavigate } from "react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { signUp } from "../../auth-client";
import type { UserAuthType } from "../../type";

function Signup() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<UserAuthType>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit: SubmitHandler<UserAuthType> = async ({ email, password }) => {
    const { error } = await signUp.email(
      {
        email,
        password,
        name: "user",
      },
      {
        onSuccess: (ctx) => {
          console.log(ctx);
          navigate("/all-notes");
        },
      },
    );

    switch (error?.code) {
      case "INVALID_EMAIL":
        setError("email", { type: "manual", message: error.message });
        break;
      case "INVALID_EMAIL_OR_PASSWORD":
        setError("password", { type: "manual", message: error.message });
        break;
      case "VALIDATION_ERROR":
        if (error.message?.includes("[body.email]")) {
          setError("email", {
            type: "manual",
            message: error.message.split(";")[0],
          });
        } else {
          setError("password", { type: "manual", message: error.message });
        }
        console.log("yey");
        break;
      case "PASSWORD_TOO_SHORT":
        setError("password", { type: "manual", message: error.message });
        break;
      case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
        setError("email", { type: "manual", message: error.message });
        break;
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex h-screen items-center justify-center bg-[#F3F5F8] px-[16px] py-[10px] dark:bg-[#2B303B]"
    >
      <div className="flex w-full flex-col gap-[16px] rounded-[12px] bg-white px-[16px] py-[48px] sm:max-lg:max-w-[522px] sm:max-lg:px-[32px] lg:max-w-[540px] lg:px-[48px] dark:bg-[#0E121B]">
        <div className="flex w-full items-center justify-center">
          <SvgLogo className="h-[28px] w-[95px] fill-[#0E121B] dark:fill-[#FFFFFF]" />
        </div>
        <div className="flex flex-col gap-[8px] text-center">
          <p className="font-inter text-[24px]/[120%] font-bold tracking-[-0.5px] dark:text-white">
            Create Your Account
          </p>
          <p className="font-inter text-[14px]/[130%] tracking-[-0.2px] dark:text-[#CACFD8]">
            Sign up to start organizing your notes and boost your productivity.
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
              className="h-[42px] rounded-[8px] border border-[#CACFD8] px-[16px] py-[12px] placeholder:font-inter placeholder:text-[14px]/[130%] placeholder:tracking-[-0.2px] hover:bg-[#F5F7FA] dark:border-[#525866] dark:text-white dark:placeholder:text-[#525866] dark:hover:bg-[#232530]"
              autoComplete="email"
              {...register("email")}
            />
            {errors.email && (
              <p className="ml-[10px] text-xs text-red-600">
                {errors.email?.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="password"
              className="h-[17px] font-inter text-[14px]/[120%] font-medium tracking-[-0.2px] dark:text-white"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="h-[44px] rounded-[8px] border border-[#CACFD8] px-[16px] py-[12px] hover:bg-[#F5F7FA] dark:border-[#525866] dark:text-white dark:hover:bg-[#232530]"
              autoComplete="current-password"
              {...register("password")}
            />
            {/* <div className="flex items-center gap-[8px]">
              <SvgIconInfo className="size-[16px] stroke-[#525866] dark:stroke-[#99A0AE]" />
              <p className="font-inter text-[12px]/[140%] font-normal tracking-[0px] dark:text-[#99A0AE]">
                At least 8 characters
              </p>
            </div> */}
            {errors.password ? (
              <p className="ml-[10px] text-xs text-red-600">
                {errors.password?.message}
              </p>
            ) : (
              <div className="flex items-center gap-[8px]">
                <SvgIconInfo className="size-[16px] stroke-[#525866] dark:stroke-[#99A0AE]" />
                <p className="font-inter text-[12px]/[140%] font-normal tracking-[0px] dark:text-[#99A0AE]">
                  At least 8 characters
                </p>
              </div>
            )}
          </div>
          <button className="h-[44px] rounded-[8px] bg-[#335CFF] font-inter text-[16px]/[120%] font-semibold tracking-[-0.3px] text-white hover:bg-[#2547D0] active:bg-[#335CFF]">
            Sign up
          </button>
        </div>
        <div className="flex flex-col gap-[16px] border-t border-t-1 border-[#E0E4EA] pt-[24px] text-center dark:border-[#232530]">
          <p className="font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]">
            Or log in with:
          </p>
          <button className="flex items-center justify-center rounded-[12px] border-1 border-[#CACFD8] px-[12px] py-[16px] hover:bg-[#F5F7FA] active:bg-white dark:border-[#525866] dark:hover:bg-[#232530] dark:active:bg-[#0E121B]">
            <SvgIconGoogle className="h-[25px] w-[24px] fill-[#0E121B] dark:fill-[#FFFFFF]" />
            <p className="px-[16px] font-inter text-[16px]/[100%] font-medium tracking-[0.5px] dark:text-white">
              Google
            </p>
          </button>
        </div>
        <hr className="text-[#E0E4EA] dark:text-[#232530]" />
        <div className="text-center">
          <p className="font-inter text-[14px]/[130%] tracking-[-0.2px] text-[#525866] dark:text-[#CACFD8]">
            Already have an account?{" "}
            <Link to={"/login"}>
              <span className="text-[#0E121B] hover:text-[#335CFF] dark:text-white">
                Login
              </span>
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}

export default Signup;
