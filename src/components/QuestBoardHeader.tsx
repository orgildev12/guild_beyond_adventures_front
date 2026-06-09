import Button from "./Button";

const QuestBoardHeader = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-4 mx-10 mt-10">
            <p className="text-3xl font-bold text-gray-800">Quest Board</p>
            <p className="text-lg font-medium text-gray-500 max-w-200">Choose your next epic adventure! There is travels that you can only experience from Mongolia. Let’s make unforgetable memories together.</p>
            <div className="flex flex-row gap-[12px] mt-4">
                <Button text="See routes" variant="primary" onClick={() => {}} />
                <Button text="Available dates" variant="secondary" onClick={() => {}} />
            </div>
        </div>
    );
}

export default QuestBoardHeader;