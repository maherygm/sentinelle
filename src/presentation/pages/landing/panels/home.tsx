import React, { useEffect, useState } from 'react'
import DarkModeSwitch from '@/presentation/components/darkModeSwitch'
import LangSelection from '@/presentation/components/LangSelection'
import Navbar from '../layouts/navbar'
import { Button } from '@heroui/button'
import {t} from '@/core/config/translation/i18nHelper'



import ImageCube from '@/presentation/assets/image/illustrations/3DFloatRound.png' 
import ImageRound from '@/presentation/assets/image/illustrations/roundArrow.png' 
import { ArrowDownLeft } from 'lucide-react'
import ScrollToTop from '@/presentation/components/scrollToTop/scrollToTop'
import Band from '@/presentation/components/band/band'

import ChatbotComponent from '@/presentation/components/assistance/ChatbotComponent'
import ScrollSlider from '@/presentation/components/sliderScroll/ScrollSlider'
import { HorizontalPin } from '@/presentation/components/gsapPins'

import EpicRound from '@/presentation/assets/image/illustrations/EpicRound1.png'
import EpicModule from '@/presentation/assets/image/illustrations/mogule3-1.png'
import CardProblem from '@/presentation/components/cardProblem'

import ImgSolution1 from '@/presentation/assets/image/illustrations/imgSolution1.png'
import ImgSolution2 from '@/presentation/assets/image/illustrations/imgSolution2.png'
import ImgSolution3 from '@/presentation/assets/image/illustrations/imgSolution3.png'
import MainFooter from '../layouts/footer/mainFooter'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom'

const epidemicsData = [
    { id: 1, name: "Grippe", cases: 12000, deaths: 200, transmissionRate: "Modéré" },
    { id: 2, name: "COVID-19", cases: 500000, deaths: 15000, transmissionRate: "Élevé" },
    { id: 3, name: "Ebola", cases: 3500, deaths: 1800, transmissionRate: "Très élevé" },
    { id: 4, name: "Dengue", cases: 9000, deaths: 50, transmissionRate: "Moyen" },
  ];

const HomePage = () => {

    useEffect(() => {
        AOS.init();
      }, []);
    

  return (
    <div className='main-home dark:bg-slate-900'>
        <div className="banner bg-gradient-background bg-transparent">
            <div className="banner bg-point-background bg-transparent">
                <div className='h-screen max-w-[1600px] w-[90%]  mx-auto'>
                <div className='headbar swipeFadeDown flex h-[60px] swipeFadeUp justify-between items-center'>
                    <div className="sign-top-left flex items-center  font-syne">
                        <span className='bg-light-custom-primary rounded-xl h-10 w-10 text-center text-white flex justify-center items-center m-auto flex-col'>
                            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAADvElEQVR4nO2Yy28PURTHhyYlulLxiFdtGpFYqB0NaRcEISwRj40/gBKRSBBvideCBaGRSESUSEq8VuKtqcQrUdZaCaFVb8pHTp2J4/bO7zftzCwG32Q2c2fO+X7vPefcc28Q/MdfCmA2cEKf2UGeACyjJ5YGeQHQ4hHQEuQFQLtHQHuQFwDnPQIag7wAqAK6DPlvwKQgTwD2GwF7Yv7TPysyIyQEgHfAHZnhYkSAauCHPtWFyAEDgJO6Uo+BiWkLEPIWz4GBzjfjgLXALeCTJwc+69g6oML5d73z7dW0BXR6CM01xOt19uLiK3AMGKM2njjjT9MWIGHjYrdsThpWLiSBW4FmfdqcpA7xFtjieb8yi6oihCw+ehxfAJYAgz02BuvYxYhVeQecAmalSt4QGChhIxXFQ/4+MK0XtqYDDxwb+zIh7nEuYWMhszaoD3bKgAbH1vJsWP92Os6JeSHfL4G9fsBpJ4xGpsv6T4f1TtgMSsFmGfDQ2K1Ph61/9m2pnG7GFgBvgCtAqfNfKbBLK5EUgp2eb2qM3e/A6CwErLXVxhk7Z8YmO2NC2MVOj/1LZnx1FgJuGwdLnLH5wGvgsmd23fIraC1SHG4mOUk9BTq0Ja4yvU1YOrt8db6AzbgCyjV8wmTuLg6yW0snC5TEOcO66NKucmoh50Xs+kJoR8S3L8w3wuesNoOCJkn4Qo7k8B2F0IiguZcCSlVEa1QSh9C2oxBWBFkKAIbHWu7o/5uTCPCFkJTNvcAU864t4n/pc77EWu5oDi+MnznAGZMXd4va1ErQoofyxvAYGCeJPckaPVt+30MM2fcmiUcnWdVYZVTHnxcTAGxXctuK3CXdSEQ2QsAa4+BikRDyLrfpozqLbGR1WQioiGol4iaxzLyK2Oq8r3XybmzqAtTREePoQV8SNaKZe2TsHkqHrd/ZWKedbki5ne4ERqXLuqfThU6yNvSxZMrMW/Le4pA6tGd55jiWfr6mFzZqnbBBq1hVlsSHARuBV93ueopAD+yyl5RH1PllTrUJYUuwNJNHgXlpES8BNjuXVS/1lmFxxLXKdz3A3NOnzWxSODG/SG89fDiedv0PscGMS7t7uA8XW4fsyStiRQUzkgqwpy20pRgaUaHqgOvABw8ReXcNWBXeyFlo2PiQ7HQmBhyDm2L+N0YPRh0+wp7v52W1AiUaRo0qJlZTBczsLQngeOo5kGCDsr19U9wNj1/C6xLPfBIAEzyhMD7IC4BKj4DKIE8ADhryB4I8gl8rka+Z/49/DT8B+kvOttHs3JIAAAAASUVORK5CYII=" className='w-7 h-7' alt="virus" />
                        </span>
                        <p className="ml-2 flex flex-col text-[18px]">
                            <span className="first-letter text-center font-Poppins font-extrabold bg-gradient-to-r from-red-500 to-blue-700 bg-clip-text">
                                {process.env.REACT_APP_PROJECT_NAME}
                            </span>
                            <span className="text-[10px]">by Supernova</span>
                        </p>
                    </div>

                    <div className='flex gap-1'> 
                        <LangSelection />
                        <DarkModeSwitch />
                    </div>
                </div>

                <div className="banner flex  h-[100vh] max-w-[1100px] -mt-16 mx-auto my-auto items-center">
                    <div className=" left w-1/2 swipeFadeDown">
                        <div className="title">
                            <div className='text-[35px] font-bold bg-gradient-to-r from-red-500 to-blue-700 text-transparent bg-clip-text mb-4'>
                                <div className="flex items-center ">
                                    <span className='text-[40px]'>{t('banner.title1')} </span>
                                    <div className='bg-indigo-200 ml-5 w-[150px] h-[40px] rounded-full'><img src={ImageCube} className='relative  left-2' width={"100px"} alt="Image cube" /></div>
                                </div>

                                <div className="flex flex-col">
                                    <span className='text-[40px]'>{t('banner.title2')} </span>

                                    <div className="flex items-center">
                                        <span className='text-[40px]'>{t('banner.title3')} </span>
                                        <span className='text-[40px] bg-gradient-to-r from-red-500 to-blue-700 text-white px-2 rounded-xl ml-4 -rotate-3'> {t('banner.title4')}</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <p className='text-[14px] mb-4'>{t('banner.p1')}</p>

                        <div className='flex gap-3 mt-3 mb-5 border-b-1 border-slate-300 pb-4'>
                            <Link to={"/landing/pages"}><Button className='bg-light-custom-primary text-white rounded-3xl'>{t('banner.b1')}</Button></Link>
                            {/* <Button className='text-[#8506d4] rounded-3xl' variant='bordered' color='secondary'>Test</Button> */}
                        </div>

                        <div className='flex items-center'>
                            <img src={ImageRound} className='mr-6 w-[50px]' alt="" />
                            <small className='w-[350px]'>{t('banner.p2')}</small>
                        </div>

                    </div>

                    <div className="right w-1/2 zoom ml-20">
                        <div className='flex w-full  gap-4 flex-row'>
                            <div className='flex gap-4'>
                                <div className='rounded-2xl imageBanner1 bg-red-500 h-[450px] w-[250px]'>
                                    
                                </div>
                            </div>

                            <div className='flex flex-col gap-4 mt-3'>
                                 <div className='imageBanner2 rounded-2xl bg-red-500 h-[210px] w-[280px]'>
                                    
                                </div>

                                <div className='imageBanner3 rounded-2xl bg-red-500 h-[225px] w-[280px]'>
                                    
                                </div>
                            </div>
                        </div>

                        <div className="sign-image3 hover:scale-110 absolute right-[350px] top-20 bottom-32 backdrop-blur-md mt-[130px] h-[140px] w-[140px] rounded-full bg-slate-300 bg-opacity-45 shadow-lg transition">
                            <svg className="absolute turnInfinite w-[140px] h-[140px]" viewBox="0 0 200 200">
                                <defs>
                                <path id="circlePath" d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
                                </defs>
                                <text fill="black" fontSize="14" fontWeight="bold">
                                <textPath xlinkHref="#circlePath" className='flex justify-between' startOffset="50%" textAnchor="middle">
                                    {t('banner.circleText')}
                                </textPath>
                                </text>
                                </svg>
                                <ArrowDownLeft className=" absolute top-7 left-7 text-black w-20 h-20" />
                            </div>
                    </div>


                </div>
            </div>
        </div>

        <Band />

        <div className='bg-cyan-400  rounded-3xl -mt-16 max-w-[1600px] w-[90%] mx-auto h-[200px]' data-aos="fade-up">
            <div className='relative text-center ring-4 z-30 ring-slate-50 -right-[40%] w-[200px] -top-6 p-2 rounded-full text-white bg-slate-900'>
                {t('banner.b2T1')}
            </div>

            <div className='bg-light-custom-primary z-20 bg-about h-full relative rounded-3xl p-5 -top-10'>
                <img src={EpicRound} className='img-about1 floating-element relative fl top-32 -right-40' width={'10px'} alt="" />
                <img src={EpicModule} className='img-about2 floating-element-vertical  relative fl top-32 left-[1000px]' width={'20px'} alt="" />
            </div>

            

            <p className='text-[14px] w-[60%] mx-auto text-center'>{t('banner.b2P2')}.</p>
        </div>



        <div className='relative -top-10 bg-card-background'>
            <div className='bg-gradient-background'> 
                <HorizontalPin />
            </div>
        </div>

        <div className='relative  mx-auto -top-[500px]'>
            <div className='flex max-w-[1600px] w-[90%] mx-auto sm:flex-row flex-col sm:justify-between justify-center items-center'>
                <h1 className="text-[30px] font-bold w-[600px]" data-aos="fade-left">Les Défis de la Gestion des Épidémies</h1>

                <small className='w-[400px] bg-white bg-opacity-75 p-4 rounded-3xl' data-aos="fade-left">La gestion des épidémies représente l'un des plus grands défis pour la santé publique mondiale. La rapidité avec laquelle les maladies se propagent, combinée à un manque de réactivité et à la dispersion des données essentielles, complique considérablement la prise de décision en temps réel.</small>
            </div>

            <div className="card-problem mt-[72px]" data-aos="fade-up-right">
                <div className={'flex gap-4 max-w-[1600px] w-[90%] mx-auto'}>
                <CardProblem number={1} bg={"bg-problem"} title="Manque d'informations claire sur les " description="Le manque d’informations claires et centralisées sur les épidémies est un problème majeur dans la gestion des crises sanitaires. Souvent, les données relatives à la propagation des maladies, aux foyers d'infection et aux mesures de prévention sont dispersées entre différents organismes et institutions, rendant leur accès difficile et leur exploitation complexe." />
                {/* <div className='-translate-y-6'>
                    <CardProblem number={2} bg={"bg-problem2"} title="Un manque de réactivité face aux épidémies" description="Les épidémies se propagent rapidement, mettant à l’épreuve les systèmes de santé et les autorités sanitaires. Pourtant, le manque de surveillance en temps réel et l'absence d'outils d'analyse avancés retardent souvent la détection des foyers d'infection." />
                </div> */}
                <div className='-translate-y-6'>
                    <CardProblem number={2} bg={"bg-problem3"} title="Des données éparpillées et peu exploitables" description="La gestion d’une épidémie repose sur des données précises et accessibles. Cependant, les informations essentielles (taux d’infection, localisation des foyers, disponibilité des ressources médicales) sont souvent dispersées entre plusieurs institutions, rendant leur exploitation difficile." />
                </div>
                </div>
            </div>
        </div>

        

        <div className='bg-solution h-[700px] relative -top-[400px]' data-aos="zoom-in">
            <div className={'flex bg-point-background flex-col gap-4 max-w-[1600px] w-[90%] mx-auto'}>
                <h1 className={"text-[80px]"}>Ce qu'on propose ?</h1>
                
                <div className="solution-card  w-[600px] mb-10 hover:rotate-0 transition hover:bg-light-custom-primary backdrop-filter backdrop-blur-sm shadow-medium hover:ring-4 ring-offset-4 ring-indigo-900 hover:text-white rotate-2 flex gap-4 bg-white bg-opacity-80 rounded-2xl" data-aos="flip-left">
                    <img src={ImgSolution1} className='absolute -top-10 -left-5 solution-img' width={"30px"} alt="" />

                    <div className="info relative w-[450px] -right-36 flex flex-col p-4">
                        <h1 className='fon-bold  text-[30px]' data-aos="flip-left">Prevention </h1>
                        <p className='text-[14px]'>: La prévention est la clé pour limiter la propagation des maladies. Grâce à une surveillance continue et une communication claire, Sentinel aide à sensibiliser les communautés et à mettre en place des mesures préventives avant que l'épidémie ne se propage.</p>
                    </div>
                </div>

                <div className="solution-card w-[600px] hover:rotate-0 transition hover:bg-light-custom-primary hover:ring-4 hover:text-white ring-offset-4 ring-indigo-900  mb-10 relative -right-[500px] -rotate-2 flex gap-4 bg-white bg-opacity-40  backdrop-filter backdrop-blur-sm shadow-medium border border-gray-100 rounded-2xl" data-aos="flip-left">
                    <img src={ImgSolution2} className='absolute -top-10 -left-5 solution-img' width={"30px"} alt="" />

                    <div className="info relative w-[450px]  -right-36 flex flex-col p-4">
                        <h1 className='fon-bold  text-[30px]'>Prediction</h1>
                        <p className='text-[14px]'>Anticiper les épidémies avant qu'elles n’atteignent un point de non-retour est essentiel. Sentinel utilise des outils analytiques avancés pour prévoir les foyers d'infection et identifier les zones à risque, permettant ainsi une réponse rapide et ciblée.</p>
                    </div>
                </div>

                <div className="solution-card hover:text-white hover:rotate-0 transition hover:bg-light-custom-primary backdrop-filter backdrop-blur-sm shadow-medium hover:ring-4 ring-offset-4 ring-indigo-900  w-[600px] mb-10 rotate-2 relative -right-[300px] flex gap-4 bg-white bg-opacity-80 rounded-2xl">
                    <img src={ImgSolution3} className='absolute -top-10 -left-5 solution-img' width={"30px"} alt="" />

                    <div className="info relative w-[450px] -right-36 flex flex-col p-4">
                        <h1 className='fon-bold  text-[30px]'>Assistance</h1>
                        <p className='text-[14px]'>En cas de crise, une assistance efficace est cruciale pour minimiser les impacts. Sentinel facilite la gestion des ressources et coordonne les efforts d’intervention, garantissant un soutien rapide aux zones les plus touchées.</p>
                    </div>
                </div>
            </div>
        </div>

        <div className="relative overflow-hidden donation rounded-t-[40px] -top-20 z-10 donate bg-black -mb-40 ">
            <div className='bg-black bg-opacity-30'>
                <div className='flex justify-center text-center flex-col gap-4 max-w-[1600px] h-[300px] w-[90%] mx-auto p-4'>
                <h1 className='text-[40px] font-bold text-white'>Donation</h1>
                <p className='text-white text-[14px] w-[700px] mx-auto'>Chaque contribution compte dans la lutte contre les épidémies. Votre soutien financier permet de renforcer nos efforts pour anticiper, surveiller et gérer les crises sanitaires. Grâce à vos dons, nous pouvons améliorer les outils de surveillance en temps réel, développer des solutions innovantes pour la prévention et la prédiction des épidémies, et offrir une assistance rapide aux communautés touchées.</p>
                <Button className='bg-orange-400 text-white w-[300px]  mx-auto'>Donation</Button>
                </div>
            </div>
        </div>

        <div className="bg-slate-900 h-[500px] z-20 ">
            <div className=" rounded-t-md h-full flex gap-4 max-w-[1600px] w-[90%]  mx-auto">
                <MainFooter />
            </div>
        </div>
       </div>

       <ChatbotComponent />
       <Navbar />
       <ScrollSlider />
       <ScrollToTop />
    </div>
  )
}

export default HomePage