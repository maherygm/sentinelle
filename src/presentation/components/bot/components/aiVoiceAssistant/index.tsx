import { VoiceAssistType } from '../../../../types/voiceAssistantTypes';
import { Player } from '@lottiefiles/react-lottie-player';
import "./style.scss"

export function AiVoiceAssitant({ isSPeaking=true } : VoiceAssistType){
    return(
        <div className={`voice-asssitant-container ${isSPeaking ? "speak" : ""}`}>
            <div className="blob-voice">
            <Player
                autoplay
                loop
                src="https://lottie.host/5685a641-d486-418a-821a-05cb1f6406ed/QEFc3vi7BE.json"
                style={{ height: '75px', width: '75px' }}
                background='transparent'
                >
             </Player>
            </div>
        </div>
    )
}