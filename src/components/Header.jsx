import DarkModeButton from "./DarkmodeButton"
import LightModeButton from "./LightModeButton"



function Header(){
    return (
        <div className="relative flex flex-col md:flex-row justify-between font-['Vollkorn'] w-full lg:w-5xl px-8 pt-14 pb-4">
          <div id="darkMode" className="absolute top-5 right-5">
            <DarkModeButton/>
            <LightModeButton/>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">The creative crew</h1>
          <div className="p-5 md:w-100 lg:w-110">
            <h2 className="font-bold text-lg md:text-xl">Who we are</h2>
            <p className="md:text-lg">We are a team of creatively diverse, driven, innovative individuals working in various locations from the world.</p>
          </div>
        </div>
    )
}

export default Header