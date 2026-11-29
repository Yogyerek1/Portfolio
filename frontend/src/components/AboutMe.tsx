import profileImg from "../assets/profileImg.png";

type AboutMeProps = {
  name?: string;
  description?: string;
};

export default function AboutMe({ name, description }: AboutMeProps) {
  return (
    <div className="abyssal-hero-bg border-b border-[#93c5fd]/15 flex flex-col items-center w-full h-full pt-14 pb-14 p-5 relative overflow-hidden">
      <div className="relative z-10">
        <img
          src={profileImg}
          alt="ProfileImg"
          className="bounce-y m-16 h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-56 lg:w-56 xl:h-64 xl:w-64 rounded-full border-[3px] border-[#60a5fa]/50 shadow-[0_0_44px_rgba(37,99,235,0.3),0_18px_34px_rgba(0,0,0,0.7)] hover:shadow-[0_0_54px_rgba(59,130,246,0.45),0_22px_40px_rgba(0,0,0,0.75)] transition-all duration-300"
        />
      </div>
      <div className="relative z-10">
        <h1 className="text-3xl text-center md:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight transition-all duration-300">
          {name}
        </h1>
      </div>
      <div className="mt-6 relative z-10">
        <p className="text-lg md:text-xl text-center text-[#9db0cc] font-light italic max-w-2xl">
          {description}
        </p>
      </div>
    </div>
  );
}
