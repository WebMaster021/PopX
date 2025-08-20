import { useNavigate } from "react-router-dom";

const SignUpScreen = () => {
    const navigate = useNavigate();

    const onSubmit = (e) => {
        e.preventDefault();
        navigate("/profile-screen");
    };
    return (
        <div className="layout">
            <div className="flex w-[188px] ml-[20px]">
                <p className="text-[#1D2226] mb-[31px] mt-[40px] font-rubik-medium text-[28px] leading-[36px] opacity-100">Create your PopX account</p>
            </div>
            <div className="mx-[20px] mb-[29px] h-[49px] w-[335px]">
                <label
                    className="mb-[-7px] text-[#6C25FF] block text-sm font-rubik-medium text-[13px] leading-[17px] opacity-100 top-[-1px]">
                    Full Name
                </label>
                <input type="text" placeholder="Marry Doe"
                       className="rounded-[6px] h-[40px] w-full border border-[#CBCBCB] px-3 py-2 placeholder-[#1D2226] focus:outline-none "/>
            </div>
            <div className="mx-[20px] mb-[29px] h-[49px] w-[335px]">
                <label
                    className="mb-[-7px] text-[#6C25FF] block text-sm font-rubik-medium text-[13px] leading-[17px] opacity-100 top-[-1px]">
                    Phone number
                </label>
                <input type="number" placeholder="Marry Doe"
                       className="rounded-[6px] h-[40px] w-full border border-[#CBCBCB] px-3 py-2 placeholder-[#1D2226] focus:outline-none "/>
            </div>
            <div className="mx-[20px] mb-[29px] h-[49px] w-[335px]">
                <label
                    className="mb-[-7px] text-[#6C25FF] block text-sm font-rubik-medium text-[13px] leading-[17px] opacity-100 top-[-1px]">
                    Email address
                </label>
                <input type="email" placeholder="Marry Doe"
                       className="rounded-[6px] h-[40px] w-full border border-[#CBCBCB] px-3 py-2 placeholder-[#1D2226] focus:outline-none "/>
            </div>
            <div className="mx-[20px] mb-[29px] h-[49px] w-[335px]">
                <label
                    className="mb-[-7px] text-[#6C25FF] block text-sm font-rubik-medium text-[13px] leading-[17px] opacity-100 top-[-1px]">
                    Password
                </label>
                <input type="password" placeholder="Marry Doe"
                       className="rounded-[6px] h-[40px] w-full border border-[#CBCBCB] px-3 py-2 placeholder-[#1D2226] focus:outline-none "/>
            </div>
            <div className="mx-[20px] mb-[29px] h-[49px] w-[335px]">
                <label
                    className="mb-[-7px] text-[#6C25FF] block text-sm font-rubik-medium text-[13px] leading-[17px] opacity-100 top-[-1px]">
                    Company name
                </label>
                <input type="text" placeholder="Marry Doe"
                       className="rounded-[6px] h-[40px] w-full border border-[#CBCBCB] px-3 py-2 placeholder-[#1D2226] focus:outline-none "/>
            </div>
            <div className="flex flex-col ml-[20px] justify-end">
                <p className="text-[#1D2226] font-rubik-normal text-[13px] leading-[17px] opacity-100">Are you an Agency?*</p>
                <div className="flex gap-4 mt-1">
                    <label><input type="radio" name="agency" value="yes" /> Yes</label>
                    <label><input type="radio" name="agency" value="no" /> No</label>
                </div></div>

            <button className="bg-[#6C25FF]" onClick={onSubmit}><p>Create Account</p></button>
        </div>
    )
};

export default SignUpScreen;