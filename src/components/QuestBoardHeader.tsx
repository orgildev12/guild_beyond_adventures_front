import Button from "./Button";

const QuestBoardHeader = () => {
    return (
        <div className="flex flex-row items-center justify-center gap-6 mt-[80px] mb-[56px]">
            <div className="w-[80px] h-[4px] bg-[#292D32] rounded-full mt-2"></div>
            <p className="text-[64px] font-bold text-gray-800">Quest Board</p>
            <div className="w-[80px] h-[4px] bg-[#292D32] rounded-full mt-2"></div>
        </div>
    );
}

export default QuestBoardHeader;