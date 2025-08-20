import { useNavigate } from "react-router-dom";

const LandingScreen = () => {
     const navigate = useNavigate();
     const onRegistered = (e) => {
         e.preventDefault();
        navigate('/login-screen');
     };
     const onCreate = (e) => {
         e.preventDefault();
         navigate('/signup-screen');
     }

    return (
        <div className="layout flex flex-col justify-end">
            <div className="flex flex-col justify-end text-left left-[20px] ml-[20px]">
                <h1 className="text-[#1D2226] font-rubik-medium text-[28px] leading-[17px] mb-[10px] opacity-100">Welcome to PopX</h1>
                <p className="text-[#1D2226] w-[232px] text-[18px] leading-[26px] opacity-60 font-rubik-normal" >Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
            </div>
            <div>
                <button className="bg-[#6C25FF] mb-[10px] mt-[29px]" onClick={onCreate}>
                    <p className="text-[#FFFFFF] font-rubik-medium text-[16px] leading-[17px] opacity-100" >Create Account</p>
                </button>
                <button className="bg-[#6C25FF4B] mb-[41px]" onClick={onRegistered} >
                    <p className=" text-[#1D2226] font-rubik-medium text-[16px] leading-[17px] opacity-100">Already Registered? Login</p>
                    </button>
            </div>

        </div>
    )
};

export default LandingScreen;