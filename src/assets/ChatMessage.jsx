import { MdSmartToy } from "react-icons/md";

const ChatMessage = ({ chat }) => {
  return (
    <>
      {chat.role !== "model" ? (
        <div className="user-message flex justify-end    ">
          <p className="px-[16px] py-[12px] max-w-[75%] bg-blue-500/70 rounded-l-xl rounded-t-xl rounded-br-[3px] text-[#fff] break-words whitespace-pre-line text-sm">
            {chat.text}
          </p>
        </div>
      ) : (
        <div className="bot-message flex gap-3  item-center ">
          <span className="bg-blue-500/70 f rounded-full   mt-4 flex-shrink-0 flex  h-[40px]  items-center p-2     ">
            <MdSmartToy size="20" className="fill-[#fff]" />
          </span>
          <p className="px-[16px] py-[12px] max-w-[75%] bg-[#F6F2FF] rounded-t-xl rounded-r-xl break-words whitespace-pre-line text-sm ">
            {chat.loading ? "..." : chat.text}
          </p>
        </div>
      )}
    </>
  );
};

export default ChatMessage;
