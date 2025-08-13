import { Avatar } from '@nextui-org/avatar';
import BasePay from 'src/presentation/assets/image/logo/Powered_basePay.png';

export default function FloatingAvatarEmail() {
    return (
        <div className="hidden fixed bottom-3 right-5 lg:flex items-center bg-opacity-40 p-2 rounded-full space-x-3 hover:scale-105 transition ease-in-out">
            <a href="https://mybasepay.com/" target="_blank">
                <img
                    width="99"
                    height="80"
                    src={BasePay}
                    className="custom-logo svg-logo-image entered lazyloaded"
                    alt="myBasePay"
                    decoding="async"
                    data-lazy-src="https://mybasepay.com/wp-content/uploads/2023/06/logo-light-1.svg"
                    data-ll-status="loaded"
                ></img>
            </a>
        </div>
    );
}

// const candidatesData = [
//     {
//         imageUrl: 'https://i.pravatar.cc/150?u=1',
//         name: 'John Doe',
//         mainSpecialty: 'Software Engineer',
//         yearsOfExperience: 5,
//         rank: 85,
//         sourceType: 'LinkedIn' as const,
//         specialties: ['React', 'TypeScript', 'Node.js'],
//         contact: {
//             email: 'john.doe@email.com',
//             phone: '+1-212-456-7890',
//             linkedin: 'https://linkedin.com/in/johndoe',
//         },
//     },
//     {
//         imageUrl: 'https://i.pravatar.cc/150?u=2',
//         name: 'Marie Durant',
//         mainSpecialty: 'Frontend Developer',
//         yearsOfExperience: 3,
//         rank: 78,
//         sourceType: 'Github' as const,
//         specialties: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
//         contact: {
//             email: 'marie.durant@email.com',
//             phone: '+1-212-685-0987',
//             linkedin: 'https://linkedin.com/in/mariedurant',
//         },
//     },
//     {
//         imageUrl: 'https://i.pravatar.cc/150?u=3',
//         name: 'Ahmed Hassan',
//         mainSpecialty: 'Full Stack Developer',
//         yearsOfExperience: 7,
//         rank: 92,
//         sourceType: 'LinkedIn' as const,
//         specialties: ['Python', 'Django', 'React', 'PostgreSQL'],
//         contact: {
//             email: 'ahmed.hassan@email.com',
//             phone: '+1-212-123-4568',
//             linkedin: 'https://linkedin.com/in/ahmedhassan',
//         },
//     },
//     {
//         imageUrl: 'https://i.pravatar.cc/150?u=2',
//         name: 'Marie Durant',
//         mainSpecialty: 'Frontend Developer',
//         yearsOfExperience: 3,
//         rank: 78,
//         sourceType: 'Github' as const,
//         specialties: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
//         contact: {
//             email: 'marie.durant@email.com',
//             phone: '+1-212-555-7845',
//             linkedin: 'https://linkedin.com/in/mariedurant',
//         },
//     },
//     {
//         imageUrl: 'https://i.pravatar.cc/150?u=3',
//         name: 'Ahmed Hassan',
//         mainSpecialty: 'Full Stack Developer',
//         yearsOfExperience: 7,
//         rank: 92,
//         sourceType: 'LinkedIn' as const,
//         specialties: ['Python', 'Django', 'React', 'PostgreSQL'],
//         contact: {
//             email: 'ahmed.hassan@email.com',
//             phone: '+1-212-321-1234',
//             linkedin: 'https://linkedin.com/in/ahmedhassan',
//         },
//     },
//     {
//         imageUrl: 'https://i.pravatar.cc/150?u=2',
//         name: 'Marie Durant',
//         mainSpecialty: 'Frontend Developer',
//         yearsOfExperience: 3,
//         rank: 78,
//         sourceType: 'Github' as const,
//         specialties: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
//         contact: {
//             email: 'marie.durant@email.com',
//             phone: '+1-212-789-7890',
//             linkedin: 'https://linkedin.com/in/mariedurant',
//         },
//     },
//     {
//         imageUrl: 'https://i.pravatar.cc/150?u=3',
//         name: 'Ahmed Hassan',
//         mainSpecialty: 'Full Stack Developer',
//         yearsOfExperience: 7,
//         rank: 92,
//         sourceType: 'LinkedIn' as const,
//         specialties: ['Python', 'Django', 'React', 'PostgreSQL'],
//         contact: {
//             email: 'ahmed.hassan@email.com',
//             phone: '+1-212-777-7890',
//             linkedin: 'https://linkedin.com/in/ahmedhassan',
//         },
//     },
// ];
