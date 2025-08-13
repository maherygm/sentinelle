import React from 'react';
import { useTranslation } from 'react-i18next';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/dropdown";
import { ChevronDown } from 'lucide-react';
import { Button } from '@heroui/button';

const flagUrls: Record<string, string> = {
  mg: 'https://flagcdn.com/w40/mg.png',
  fr: 'https://flagcdn.com/w40/fr.png',
  en: 'https://flagcdn.com/w40/us.png',
};

const LangSelection: React.FC = () => {
  const { i18n } = useTranslation();
  const currentLang = localStorage.getItem('i18nextLng') || 'fr';

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('i18nextLng', lang);
  };

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button variant={'light'} size="sm" className="flex items-center gap-1">
          <img src={flagUrls[currentLang]} alt="Selected Language Flag" className="w-4 h-4" />
          <span className="text-sm font-medium">{currentLang.toUpperCase()}</span>
          <ChevronDown size={16} />
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Language Selection">
        {Object.entries(flagUrls).map(([lang, url]) => (
          <DropdownItem key={lang}>
            <div className="flex items-center gap-2" onClick={() => handleLanguageChange(lang)}>
              <img src={url} alt={`${lang} Flag`} className="w-4 h-4" />
              {lang.toUpperCase()}
            </div>
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
};

export default LangSelection;
