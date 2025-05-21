import { Outlet } from "react-router-dom"
import logo from "../assets/icons/logo.svg"
const VerifyLayout = () => {
    return (
        <>
            <main className="flex flex-1 flex-col h-full overflow-hidden w-full">
                <header className="h-[80px] w-full">
                    <div className="drop-shadow-xl w-full bg-white flex items-center justify-between px-4 lg:px-8 relative">
                        <img src={logo} alt="logo" className="w-[60px] h-[65px]" />
                        <p className="font-Montserrat font-semibold text-4xl">UChat Global</p>
                        <div />
                    </div>
                </header>
                <div className="flex-1 px-6 overflow-y-auto min-h-0 w-full flex flex-col items-center pb-4 mobile:pb-6">
                    <div class="tabLayout">
                        <div class="arrow-pointer-first-three">
                            <p class="PrimaryTextFirstThree">How to Send</p>
                            <p class="SecondaryTextFirstThree">Select plateform to send message :
                                <label for="platform">
                                    "-----------------------"
                                </label>
                            </p>
                        </div>
                        <div class="afterElementFive"></div>
                        <div class="arrow-pointer-second-three">
                            <p class="PrimaryTextSecondThree">Whom to Send</p>
                            <p class="SecondaryTextSecondThree">Choose appropriate option :
                                <label for="channel">
                                    test

                                </label>
                            </p>
                        </div>
                        <div class="afterElementSix"></div>
                        <div class="arrow-pointer-third-three">
                            <p class="PrimaryTextThirdThree">What to Send</p>
                            <p class="SecondaryTextThirdThree">Write your message</p>
                        </div>
                    </div>
                    <Outlet />
                </div>
            </main>
        </>
    )
}

export default VerifyLayout