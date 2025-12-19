import { CalendarButton } from "../components/CalendarButton"
import { Displays } from "../components/Displays"
import { Hero } from "../components/Hero"



export const Home = () =>{
    return <div className="bg-gray-400">

    {/*Hero */}
    <Hero/>
    {/*Displays */}
    <Displays/>
    {/*Appointments*/}

    {/*Footer*/}
    <CalendarButton/>
    </div>
}