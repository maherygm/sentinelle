import axios from "axios";
import { useState } from "react";

import Body from '@/presentation/assets/image/illustrations/Body.png'
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import {Button} from '@heroui/button'
import imgAI from "@/presentation/assets/image/gif/ai.gif";

const options = [
    {
      index: 1,
      title: "Bouche",
      icon: "https://img.icons8.com/cotton/1x/plus.png",
      content: "Lorem Ipsum Dolor 1",
      questions: [
        "Avez-vous des aphtes ou des lésions buccales fréquentes ?",
        "Ressentez-vous une sécheresse dans la bouche ?",
        "Avez-vous des difficultés à avaler ou à mâcher ?",
      ],
    },
    {
      index: 2,
      title: "Respiratoire",
      icon: "https://img.icons8.com/cotton/1x/plus.png",
      content: "Lorem Ipsum Dolor 2",
      questions: [
        "Avez-vous des problèmes respiratoires ?",
        "Avez-vous des épisodes d’essoufflement ?",
        "Avez-vous des démangeaisons au niveau du nez ou de la gorge ?",
      ],
    },
    {
      index: 3,
      title: "Cœur",
      icon: "https://img.icons8.com/cotton/1x/plus.png",
      content: "Lorem Ipsum Dolor 3",
      questions: [
        "Avez-vous des douleurs ou palpitations cardiaques ?",
        "Ressentez-vous une oppression thoracique ?",
        "Avez-vous un essoufflement lors d’efforts ?",
      ],
    },
    {
      index: 4,
      title: "Membres",
      icon: "https://img.icons8.com/cotton/1x/plus.png",
      content: "Lorem Ipsum Dolor 4",
      questions: [
        "Avez-vous des problèmes de mouvement ou de coordination ?",
        "Ressentez-vous des douleurs dans les bras ou les jambes ?",
        "Avez-vous des engourdissements ou des picotements dans les membres ?",
      ],
    },
    {
      index: 5,
      title: "Bassin",
      icon: "https://img.icons8.com/cotton/1x/plus.png",
      content: "Lorem Ipsum Dolor 5",
      questions: [
        "Avez-vous des douleurs au niveau du bassin ?",
        "Ressentez-vous des inconforts lors de la marche ou en position assise ?",
        "Avez-vous des problèmes de contrôle urinaire ou intestinal ?",
      ],
    },
    {
      index: 6,
      title: "Ventre",
      icon: "https://img.icons8.com/cotton/1x/plus.png",
      content: "Lorem Ipsum Dolor 6",
      questions: [
        "Ressentez-vous des maux de ventre ?",
        "Avez-vous des ballonnements ou des crampes abdominales ?",
        "Avez-vous des nausées ou des troubles digestifs fréquents ?",
      ],
    },
    {
      index: 7,
      title: "Pieds",
      icon: "https://img.icons8.com/cotton/1x/plus.png",
      content: "Lorem Ipsum Dolor 7",
      questions: [
        "Avez-vous des difficultés à marcher ?",
        "Ressentez-vous des douleurs ou des gonflements au niveau des pieds ?",
        "Avez-vous des sensations de froid ou d’engourdissement dans les pieds ?",
      ],
    },
  ];
  

// Fonctions d'aide pour positionner les icônes sur l'image
const getLeft = (index) => {
  switch (index) {
    case 1:
      return "52.1%";
    case 2:
      return "38.5%";
    case 3:
      return "53%";
    case 4:
      return "90.3%";
    case 5:
      return "29.5%";
    case 6:
      return "50%";
    case 7:
      return "70.2%";
    case 8:
      return "43.5%";
    default:
      return "0%";
  }
};

const getTop = (index) => {
  switch (index) {
    case 1:
      return "5.5%";
    case 2:
      return "25%";
    case 3:
      return "27.5%";
    case 4:
      return "50.8%";
    case 5:
      return "73.3%";
    case 6:
      return "71%";
    case 7:
      return "92.5%";
    case 8:
      return "93.5%";
    default:
      return "0%";
  }
};



const Home = () => {
  const [activeRegions, setActiveRegions] = useState([]);
  const [responses, setResponses] = useState({});
  const [comment, setComment] = useState("");

  // Bascule l'état d'activation d'une région
  const toggleRegion = (index) => {
    setActiveRegions((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  // Met à jour la réponse pour une question donnée
  const handleResponseChange = (regionIndex, questionIndex, value) => {
    setResponses((prev) => ({
      ...prev,
      [regionIndex]: {
        ...prev[regionIndex],
        [questionIndex]: value,
      },
    }));
  };


  const [responsesChat, setResponsesChat] = useState("");
  const [loadingResponChat, setLoadingResponChat] = useState(false);

  const handleSubmit = async () => {
    // Formater les réponses sélectionnées
    const selectedResponses = options.map(option => {
      const selectedQuestions = option.questions.filter((question, qIndex) => {
        return responses[option.index]?.[qIndex] === true; // Vérifie si la question est sélectionnée
      });
  
      if (selectedQuestions.length > 0) {
        return {
          region: option.title,
          questions: selectedQuestions,
        };
      }
  
      return null;
    }).filter(response => response !== null); // Filtrer les réponses nulles
  
    // Afficher ou traiter les réponses
    console.log("Réponses sélectionnées :", selectedResponses);
    console.log("Commentaire :", comment);
  
    // Traitez ou envoyez les données selon vos besoins

    // Envoyer les données à l'API
    setLoadingResponChat(true);
    setResponsesChat("");
    const response = await axios.post(process.env.REACT_APP_BACKEND_URL + '/ai/assist', {
      message: JSON.stringify(selectedResponses),
    });

    if (response.status === 200) {
      console.log('response', response.data);
      setResponsesChat(response.data);
      setLoadingResponChat(false);

    }
  };

 
  

  return (
    <div className="p-4">
          <div className="flex flex-col w-full mx-auto  p-0">
            <Link className="absolute top-2 cursor-pointer" to={'/landing'}>
            
            <Button isIconOnly color='secondary'><ArrowLeft /></Button></Link>
              {/* <div>
                  <h1 className="text-center text-2xl font-bold">Consultation</h1>
              </div> */}
              <h1 className="mt-8 mb-4 bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-xl font-bold text-transparent">
                  <span className="bg-clip-text text-2xl  text-transparent bg-gradient-to-r from-blue-500 to-light-custom-primary">
                      Bienvenue sur le questionnaire pour la Consultation
                  </span>
              </h1>
        <div className="flex flex-col md:flex-row gap-4 ">
          {/* Section Right : Liste des régions avec questionnaire */}
          <div className="w-full max-h-[80vh] overflow-y-auto pr-1 md:w-2/3">
            <ul className="list-none m-0 p-0 space-y-2">
              {options.map((option) => (
                <li
                  key={option.index}
                  data-index={option.index}
                  className={`rounded-lg overflow-hidden ${
                    activeRegions.includes(option.index) ? "bg-slate-400 bg-opacity-30 backdrop-blur-sm" : "bg-slate-500  bg-opacity-45 backdrop-blur-md"
                  }`}
                >
                  <div
                    className="flex items-center p-4 cursor-pointer"
                    onClick={() => toggleRegion(option.index)}
                  >
                    <div className="w-8 h-8 mr-2 rounded-full bg-primary-200 flex items-center justify-center overflow-hidden">
                      <img src={option.icon} alt="plus icon" className="w-full h-full" />
                    </div>
                    <div className="text-sm font-bold uppercase text-slate-800">
                      {option.title}
                    </div>
                    <div className="ml-auto">
                      <svg
                        className={`w-5 h-5 transition-transform duration-300 ${
                          activeRegions.includes(option.index) ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                  {activeRegions.includes(option.index) && (
                    <div className="p-4 bg-white bg-opacity-170">
                      {option.questions.map((question, qIndex) => (
                        <div key={qIndex} className="mb-2">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={responses[option.index]?.[qIndex] || false}
                              onChange={(e) =>
                                handleResponseChange(option.index, qIndex, e.target.checked)
                              }
                              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                            />
                            <span className="text-gray-800">{question}</span>
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <button
                onClick={handleSubmit}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Soumettre
              </button>

            {(responsesChat || loadingResponChat) && 
            
            <div className="mt-4 absolute bottom-3 left-1/2 -translate-x-1/2 z-50 max-h-72 overflow-y-auto bg-white bg-opacity-35 backdrop-blur-sm p-4  rounded-xl shadow">
              <div className="flex flex-col items-center justify-center">
                Diagnostic : 
                {responsesChat}
                {
                  loadingResponChat && <div>
                    <img src={imgAI} alt="" />
                  </div>
                }
              </div>
            </div>}
         </div>
         <div className="w-full  md:w-1/2">
            <div className="absolute top-0 h-[100vh]">
              <img
                src={Body}
                alt="Anatomy"
                className="w-full rounded-lg"
              />
              {options.map((option) => (
                <div
                  key={option.index}
                  className={`absolute w-6 h-6 -ml-5 -mt-5 cursor-pointer transition-transform duration-300 ${
                    activeRegions.includes(option.index) ? "animate-pulse scale-110" : ""
                  }`}
                  style={{ left: getLeft(option.index), top: getTop(option.index) }}
                  onClick={() => toggleRegion(option.index)}
                >
                  <img src={option.icon} alt="plus icon" className="w-full h-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
