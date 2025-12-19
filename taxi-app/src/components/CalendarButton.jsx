import { PopupButton } from "react-calendly";


export const CalendarButton = () =>{

    return (
    <div className="bg-red-400 border rounded-4xl card-hover mb-20 flex w-64 justify-center mx-auto">
        <PopupButton
        url="https://calendly.com/quadruplesheep/30min"
        rootElement={document.getElementById("root")}
        text="Click here to schedule!"
        />
    </div>
  );
};