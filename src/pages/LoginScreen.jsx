import { useNavigate } from "react-router-dom";

const LoginScreen = () => {
    const navigate = useNavigate();

    const onLogin = (e) => {
        e.preventDefault();
        navigate("/profile-screen");
    };

    return (
        <div className="layout">
            <div className="flex flex-col justify-end ml-[20px] mb-[14px] w-[188px] h-[69px]">
                <p className="text-[#1D2226] font-rubik-medium text-[28px] leading-[36px] opacity-100">Signin to your PopX account</p>
            </div>
            <div className="flex flex-col justify-end ml-[20px] mb-[33px] w-[232px]">
                <p className="text-[#1D2226] text-[18px] leading-[26px] font-rubik-normal opacity-60">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
            </div>

            <div className="mx-[20px] mb-[23px] h-[49px] w-[335px]">
                <label
                    htmlFor="email" className="mb-[-7px] text-[#6C25FF] block text-sm font-rubik-medium text-[13px] leading-[17px] opacity-100 top-[-1px]">
                    Email Address
                </label>
                <input type="email" placeholder="Enter email address"
                       className="rounded-[6px] h-[40px] w-full border border-[#CBCBCB] px-3 py-2 placeholder-[#CBCBCB] focus:outline-none "/>
            </div>

            <div className="mx-[20px] mb-[23px] h-[49px] w-[335px]">
                <label
                    htmlFor="password" className="mb-[-7px] text-[#6C25FF] block text-sm font-rubik-medium text-[13px] leading-[17px] opacity-100 top-[-1px]">
                    Password
                </label>
                <input type="email" placeholder="Enter password"
                       className="rounded-[6px] h-[40px] w-full border border-[#CBCBCB] px-3 py-2 placeholder-[#CBCBCB] focus:outline-none "/>
            </div>


            <button className="bg-[#CBCBCB]" onClick={onLogin}>
                <p className="text-[#FFFFFF] font-rubik-medium text-[16px] leading-[17px] opacity-100">Login</p>
            </button>
        </div>
    )
};

export default LoginScreen;