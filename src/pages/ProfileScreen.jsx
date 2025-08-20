
const ProfileScreen = () => {
    return (
        <div className="layout">
            <div className="flex flex-col pl-[15px] justify-center w-full h-[68px] bg-[#FFFFFF]">
                <p className="text-[#1D2226] font-rubik-normal text-[18px] leading-[21px] opacity-100">Account Settings</p>
            </div>
            <div className="flex flex-row mt-[30px]">
                <img src={'./assets/ellipse.png'} alt="Ellipse"
                className="bg-transparent h-[72px] w-[72px] bg-origin-padding bg-no-repeat rounded-[50%] opacity-100 "/>

                <div>
                    <p className="text-[#1D2226] font-rubik-medium text-[15px] leading-[19px] opacity-100">Marry Doe</p>
                    <p className="text-[#1D2226] font-rubik-normal mt-[6px] text-[14px] leading-[19px] opacity-60">Marry@Gmail.Com</p>
                </div>
            </div>
            <div className="flex text-left justify-center">
                <p className="text-[#1D2226] mx-[20px] font-rubik-normal mt-[6px] text-[14px] leading-[22px] opacity-100">Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam</p>
            </div>
        </div>
    )
};

export default ProfileScreen;