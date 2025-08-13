import React, { useState } from 'react';
import {
    FileIcon,
    RotateCcw,
    X,
    ArrowLeft,
    Mail,
    Phone,
    ChevronDown,
    Filter,
    Syringe,
} from 'lucide-react';
import { Input } from '@heroui/input';
import { Select, SelectItem } from '@heroui/select';
import { Button } from '@heroui/button';
import { motion } from 'framer-motion';
import { Chip } from '@heroui/chip';
import { Avatar } from '@heroui/avatar';
import { CircularProgress } from '@heroui/progress';
import { toast } from 'sonner';

interface GestionEpidemieProps {
    isOpen: boolean;
    showMedicament: boolean;
    showFoyer: boolean;
    onClose: () => void;
}

interface CollapsiblePanelProps {
    title: string;
    isOpen: boolean;
    onToggle: () => void;
    children: React.ReactNode;
    actions?: React.ReactNode;
}

const GestionEpidemie: React.FC<GestionEpidemieProps> = ({
    isOpen,
    showMedicament,
    showFoyer,
    onClose,
}) => {
    const [searchType, setSearchType] = useState('');
    const [selectedTypeMedicament, setSelectedTypeMedicament] = useState('');
    const [selectedMedicament, setSelectedMedicament] = useState<
        (typeof medicamentsData)[0] | null
    >(null);
    const [isFoyerPanelOpen, setIsFoyerPanelOpen] = useState(true);
    const [isMedicamentPanelOpen, setIsMedicamentPanelOpen] = useState(true);
    const [showFiltersPanel, setShowFiltersPanel] = useState(false);
    const [showMessagePanel, setShowMessagePanel] = useState(false);
    const [showVerification, setShowVerification] = useState(false);
    const [selectedContactMethod, setSelectedContactMethod] = useState('');
    const [messageContent, setMessageContent] = useState('');

    const CollapsiblePanel: React.FC<CollapsiblePanelProps> = ({
        title,
        isOpen,
        onToggle,
        children,
        actions,
    }) => (
        <div className="border rounded-lg mb-4">
            <div
                className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 cursor-pointer"
                onClick={onToggle}
            >
                <div className="flex items-center gap-2">
                    <ChevronDown
                        className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-0' : '-rotate-90'}`}
                    />
                    <h3 className="font-semibold">{title}</h3>
                </div>
                <div onClick={(e) => e.stopPropagation()}>{actions}</div>
            </div>
            <motion.div
                animate={{ height: isOpen ? 'auto' : 0 }}
                className="overflow-hidden"
            >
                <div className="p-4">{children}</div>
            </motion.div>
        </div>
    );

    const medicamentsData = [
        {
            imageUrl: 'https://example.com/med1.jpg',
            name: 'Remdesivir',
            type: 'Antiviral',
            efficacite: 85,
            laboratoire: 'Gilead Sciences',
            indications: [
                'COVID-19',
                'Ebola',
                'Fièvre hémorragique',
                'Infections virales sévères'
            ].join(', '),
            contact: {
                email: 'info@gilead.com',
                phone: '+1-800-123-4567',
                site: 'https://www.gilead.com'
            },
        },
        {
            imageUrl: 'https://example.com/med2.jpg',
            name: 'Doxycycline',
            type: 'Antibiotique',
            efficacite: 92,
            laboratoire: 'Pfizer',
            indications: ['Pneumonie', 'Maladie de Lyme', 'Choléra'].join(', '),
            contact: {
                email: 'contact@pfizer.com',
                phone: '+1-888-456-7890',
                site: 'https://www.pfizer.com'
            },
        },
        {
            imageUrl: 'https://example.com/med3.jpg',
            name: 'Chloroquine',
            type: 'Antipaludique',
            efficacite: 65,
            laboratoire: 'Sanofi',
            indications: ['Paludisme', 'Arthrite', 'COVID-19 (en recherche)'].join(', '),
            contact: {
                email: 'support@sanofi.com',
                phone: '+33-1-2345-6789',
                site: 'https://www.sanofi.com'
            },
        },
    ];

    const typesMedicaments = Array.from(
        new Set(medicamentsData.map((m) => m.type)),
    );

    const filteredMedicaments = medicamentsData.filter((m) => {
        const matchesType = m.indications.toLowerCase().includes(searchType.toLowerCase());
        const matchesMainType = selectedTypeMedicament === '' || m.type === selectedTypeMedicament;
        return matchesType && matchesMainType;
    });

    const resetFilters = () => {
        setSearchType('');
        setSelectedTypeMedicament('');
    };

    const getEfficaciteColor = (percentage: number) => {
        if (percentage < 50) return 'danger';
        if (percentage < 75) return 'warning';
        return 'success';
    };

    const getEfficaciteTextColor = (percentage: number) => {
        if (percentage < 50) return 'text-red-600';
        if (percentage < 75) return 'text-orange-600';
        return 'text-green-600';
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : '100%' }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-0 z-50 md:relative md:m-5 font-Karla backdrop-blur-sm rounded-2xl shadow-md overflow-hidden bg-white border-2 border-slate-200 dark:border-slate-700 bg-opacity-70 dark:bg-slate-800 h-screen md:h-[95vh] w-full md:w-[1500px] ${isOpen ? 'block' : 'hidden'}`}
        >
            {showMessagePanel && (
                <motion.div
                    initial={{ opacity: 0, x: '100%' }}
                    animate={{ opacity: 1, x: 0 }}
                    className="absolute inset-0 bg-white z-30 dark:bg-slate-800 p-4"
                >
                    <div className="flex justify-between items-center mb-6">
                        <Button
                            variant="light"
                            onClick={() => setShowMessagePanel(false)}
                            className="text-default-500"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Retour
                        </Button>
                        <h3 className="text-lg font-semibold">Nouveau Message</h3>
                        <div className="w-10" />
                    </div>

                    {/* ... (garder la même logique de message mais adapter les textes) ... */}
                </motion.div>
            )}

            {selectedMedicament ? (
                <div className="fadeIn overflow-y-auto">
                    <div className="mb-4 px-4 py-2 border-b-1 border-slate-200 dark:border-slate-700 flex justify-between items-center">
                        <Button
                            variant="light"
                            onClick={() => setSelectedMedicament(null)}
                            className="text-default-500"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Retour
                        </Button>
                        <h3 className="text-lg font-semibold">
                            {selectedMedicament.name}
                        </h3>
                        <Button
                            isIconOnly
                            variant="light"
                            onClick={onClose}
                            className="text-default-500"
                        >
                            <X className="w-5 h-5" />
                        </Button>
                    </div>

                    <div className="p-4 mx-5 border rounded-lg shadow-sm bg-gray-100 dark:bg-gray-700">
                        <div className="flex w-full justify-between">
                            <div className="flex items-center">
                                <Avatar
                                    src={selectedMedicament.imageUrl}
                                    className="w-10 h-10 mr-2 bg-gray-300"
                                />
                                <span className="font-semibold">
                                    {selectedMedicament.name}
                                </span>
                            </div>

                            <div className="p-2">
                                <CircularProgress
                                    value={selectedMedicament.efficacite}
                                    size="md"
                                    color={getEfficaciteColor(selectedMedicament.efficacite)}
                                    classNames={{
                                        track: 'stroke-white/10',
                                        value: 'text-xs font-semibold',
                                    }}
                                />
                                <div className="flex flex-col ml-2">
                                    <span className={`text-lg ${getEfficaciteTextColor(selectedMedicament.efficacite)} font-bold`}>
                                        {selectedMedicament.efficacite}%
                                    </span>
                                    <span className={`text-[10px] -mt-2 ${getEfficaciteTextColor(selectedMedicament.efficacite)}`}>
                                        Efficacité
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col mt-2">
                            <h3 className="font-semibold">Laboratoire:</h3>
                            <p className="mb-2 text-[13px]">
                                {selectedMedicament.laboratoire}
                            </p>

                            <h3 className="font-semibold">Indications:</h3>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {selectedMedicament.indications.split(',').map((indication, index) => (
                                    <Chip key={index} size="md" color="primary">
                                        {indication.trim()}
                                    </Chip>
                                ))}
                            </div>

                            <div className="mt-4">
                                <h3 className="font-semibold">Contact:</h3>
                                <div className="flex gap-2 mt-2">
                                    <Button
                                        variant="faded"
                                        startContent={<Mail />}
                                        className="text-primary"
                                    >
                                        {selectedMedicament.contact.email}
                                    </Button>
                                    <Button
                                        variant="faded"
                                        startContent={<Phone />}
                                        className="text-primary"
                                    >
                                        {selectedMedicament.contact.phone}
                                    </Button>
                                    <Button
                                        variant="faded"
                                        startContent={<Syringe />}
                                        className="text-primary"
                                    >
                                        {selectedMedicament.contact.site}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="fadeIn overflow-hidden">
                    <div className="mb-4 px-4 py-2 flex justify-between items-center border-b-1 border-slate-200 dark:border-slate-700">
                        <div className="flex items-center">
                            <h3 className="text-md font-semibold flex items-center gap-2 mr-2">
                                <FileIcon className="w-5 h-5" />
                                Nouveau Foyer Épidémique
                            </h3>
                            <Chip size="sm" color="danger">
                                Actif
                            </Chip>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                isIconOnly
                                variant="light"
                                onClick={resetFilters}
                                className="text-default-500"
                            >
                                <RotateCcw className="w-5 h-5" />
                            </Button>
                            <Button
                                isIconOnly
                                variant="light"
                                onClick={onClose}
                                className="text-default-500"
                            >
                                <X className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>

                    <div className="overflow-y-auto p-4 h-[calc(100vh-120px)]">
                        {showFoyer && (
                            <CollapsiblePanel
                                title="Description de l'Épidémie"
                                isOpen={isFoyerPanelOpen}
                                onToggle={() => setIsFoyerPanelOpen(!isFoyerPanelOpen)}
                            >
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p><strong>Nom:</strong> COVID-19 Variant X</p>
                                        <p><strong>Localisation:</strong> Paris, France</p>
                                        <p><strong>Cas confirmés:</strong> 1 234</p>
                                    </div>
                                    <div>
                                        <p><strong>Symptômes:</strong></p>
                                        <div className="flex flex-wrap gap-2 mt-1">
                                            <Chip size="sm" color="secondary">Fièvre</Chip>
                                            <Chip size="sm" color="secondary">Toux</Chip>
                                            <Chip size="sm" color="secondary">Dyspnée</Chip>
                                        </div>
                                    </div>
                                    <div className="col-span-2">
                                        <p><strong>Mesures d'urgence:</strong></p>
                                        <ul className="list-disc pl-5 mt-1">
                                            <li>Confinement zone affectée</li>
                                            <li>Vaccination obligatoire</li>
                                            <li>Surveillance épidémiologique</li>
                                        </ul>
                                    </div>
                                </div>
                            </CollapsiblePanel>
                        )}

                        {showFiltersPanel && (
                            <div className="px-4 mb-4 p-4 border rounded-lg bg-gray-50 dark:bg-gray-700">
                                <div className="flex flex-col md:flex-row gap-4">
                                    <Input
                                        placeholder="Rechercher par indication..."
                                        value={searchType}
                                        onChange={(e) => setSearchType(e.target.value)}
                                    />
                                    <Select
                                        placeholder="Type de médicament"
                                        value={selectedTypeMedicament}
                                        onChange={(e) => setSelectedTypeMedicament(e.target.value)}
                                    >
                                        {typesMedicaments.map((type) => (
                                            <SelectItem key={type} value={type}>
                                                {type}
                                            </SelectItem>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        )}

                        {showMedicament && (
                            <CollapsiblePanel
                                title="Médicaments Disponibles (15)"
                                isOpen={isMedicamentPanelOpen}
                                onToggle={() => setIsMedicamentPanelOpen(!isMedicamentPanelOpen)}
                                actions={
                                    <Button
                                        isIconOnly
                                        variant="light"
                                        onClick={() => setShowFiltersPanel(!showFiltersPanel)}
                                        className="text-default-500"
                                    >
                                        <Filter className="w-5 h-5" />
                                    </Button>
                                }
                            >
                                <div className="flex flex-wrap px-2 gap-2 max-h-[76vh] overflow-y-auto">
                                    {filteredMedicaments.map((medicament, index) => (
                                        <CardMedicament
                                            key={index}
                                            imageUrl={medicament.imageUrl}
                                            name={medicament.name}
                                            type={medicament.type}
                                            efficacite={medicament.efficacite}
                                            indications={medicament.indications}
                                            onDetailsClick={() => setSelectedMedicament(medicament)}
                                        />
                                    ))}
                                </div>
                            </CollapsiblePanel>
                        )}
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default GestionEpidemie;