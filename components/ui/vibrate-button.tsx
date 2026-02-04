"use client";

export default function VibrateButton() {
    const handleClick = () => {
        // Check support
        if (!("vibrate" in navigator)) {
            alert("Vibration not supported on this device");
            return;
        }

        // Vibrate for 300ms
        navigator.vibrate(60);
    };

    return (
        <button
            onClick={handleClick}
            className="flex h-12 w-full flex-row flex-nowrap whitespace-nowrap cursor-pointer items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
        >
            Click to Vibrate 📳
        </button>
    );
}
