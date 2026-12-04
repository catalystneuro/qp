import { MessageBox } from "@ui";
import { FunctionComponent, useId } from "react";
import "./ChatInput.css";

interface ChatInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  /** Locks the box and Send, for a stopped chat, an error or a missing API key. */
  disabled?: boolean;
  /** The assistant is answering: the box stays typable and Send shows loading. */
  working?: boolean;
  /** Extra large is the new chat's one box; Large is for a conversation and the side panel. */
  size?: "xl" | "lg";
}

/** The Message box with the keyboard helper under it. */
const ChatInput: FunctionComponent<ChatInputProps> = ({
  label,
  value,
  onChange,
  onSubmit,
  disabled = false,
  working = false,
  size = "lg",
}) => {
  const helperId = useId();
  return (
    <div className="chat-input">
      <MessageBox
        label={label}
        placeholder={label}
        aria-describedby={helperId}
        value={value}
        onChange={onChange}
        onSend={onSubmit}
        sending={working}
        disabled={disabled}
        size={size}
        maxRows={8}
      />
      <p id={helperId} className="chat-input-helper">
        Enter to send, Shift+Enter for a new line
      </p>
    </div>
  );
};

export default ChatInput;
