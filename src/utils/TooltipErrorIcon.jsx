// ---------------------------------------------------------------- TooltipErrorIcon Component ----------------------------------------------------------------
import { useField } from "formik";
import toolIcon from "../assets/icons/!_icon.svg";

const TooltipErrorIcon = ({ name }) => {
    const [, meta] = useField(name);
    const showError = meta.touched && meta.error;

    return (
        showError && (
            <div className="relative group -ml-8">
                <img src={toolIcon} alt="" />

                <div className="absolute z-10 hidden group-hover:block border text-red border-red font-Montserrat text-base bg-white  p-3 rounded shadow-lg bottom-6 right-[8px] whitespace-nowrap">
                    {meta.error}
                </div>
            </div>
        )
    );
};

export default TooltipErrorIcon;
