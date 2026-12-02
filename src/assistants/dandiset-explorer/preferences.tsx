import { Preferences } from "../../qpcommon/MainWindow";
import { isEmbedded } from "../../qpcommon/embed";
import getDandisetExplorerSystemPrompt, {
  assetPath,
  dandisetId,
} from "./dandisetExplorerSystemPrompt";

const suggestedPrompts: string[] = [
  ...(assetPath ? ["Tell me about this file"] : []),
  "Tell me about this Dandiset",
  "How were the recordings made?",
  "Show how to open a file in Python",
];

const AssistantDisplayInfo = () => (
  <div style={{ maxWidth: "600px", margin: "0 auto" }}>
    Assistant for exploring Dandiset {dandisetId}.
    <br />
    You can learn about the NWB data standard and the PyNWB software through the
    <br />
    <a href="https://pynwb.readthedocs.io/en/stable/tutorials/index.html">
      PyNWB tutorials
    </a>
    .
  </div>
);

const preferences: Preferences = {
  assistantName: "Dandiset Explorer",
  emptyStateTitle: `Ask about Dandiset ${dandisetId}`,
  // In Neurosift's side panel it speaks as Neurosift's Sift AI; on its own page it keeps its name.
  ...(isEmbedded && {
    emptyStateLead:
      "Sift AI starts from this Dandiset’s description and file list. Ask in plain words.",
    messageBoxLabel: "Ask Neurosift",
    productName: "Neurosift AI",
  }),
  getAssistantSystemPrompt: getDandisetExplorerSystemPrompt,
  assistantDisplayInfo: <AssistantDisplayInfo />,
  suggestedPrompts,
  requiresJupyter: true,
};

export default preferences;
