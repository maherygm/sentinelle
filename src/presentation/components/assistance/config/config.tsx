import {
  createChatBotMessage,
  createClientMessage,
  createCustomMessage,
} from "react-chatbot-kit";

import Overview from "../widget/Overview.js";

import Fligth from "../customMessage/Fligth.jsx";
import Options from "../option/Options.js";
import Quiz from "../quiz/Quiz.js";
import { Bot, X } from "lucide-react";
const botName = "Senty";

const config = {
  initialMessages: [
    createChatBotMessage(
      `Salut je suis ${botName}, Bienvenue sur notre plateforme  ! Comment puis-je vous aider aujourd'hui `
    ),
    createChatBotMessage("Voici un appercu de ce que nous faisons", {
      withAvatar: false,
      delay: 500,
      widget: "options",
    }),
  ],
  state: {
    todos: [],
  },
  widgets: [
    {
      widgetName: "overview",
      widgetFunc: (props) => <Overview {...props} />,
      props: {},
      mapStateToProps: ["gist"],
    },
    {
      widgetName: "options",
      widgetFunc: (props) => <Options {...props} />,
    },
    {
      widgetName: "JavascriptQuiz",
      widgetFunc: (props) => <Quiz {...props} />,
      props: {},
    },
  ],

  botName: botName,
  lang: "fr",
  customStyles: {
    botMessageBox: {
      backgroundColor: "#9b71f5",
    },
    chatButton: {
      backgroundColor: "#9b71f5",
    },
  },
  customComponents: {
    header: () => (
      <div
        style={{
          backgroundColor: "#9b71f5",
          padding: "15px",
          borderRadius: "3px",
          color: "white",
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        <p>Discuter avec Senty</p>
        <div
          onClick={() => {
            document
              .querySelector(".main-container-chatbot")
              .classList.add("hidden-chat");
          }}
          style={{
            position: "absolute",
            right: "9px",
            top: "7px",
            cursor: "pointer",
          }}
        >
          <X />
        </div>
      </div>
    ),
    botAvatar: () => (
      <Bot />
    ),
  },
  customMessages: {
    custom: (props) => <Fligth {...props} />,
  },
};
export default config;
