import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutPrincipal } from './components/AboutPrincipal';
import { AcademicWings } from './components/AcademicWings';
import { CampusBento } from './components/CampusBento';
import { FeeCalculator } from './components/FeeCalculator';
import { NoticeBoard } from './components/NoticeBoard';
import { AdmissionsAndDisclosure } from './components/AdmissionsAndDisclosure';
import { ContactFooter } from './components/ContactFooter';
import { AdmissionModal } from './components/AdmissionModal';

export function App() {
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [defaultGrade, setDefaultGrade] = useState<string | undefined>(undefined);

  const handleOpenAdmission = (grade?: string) => {
    setDefaultGrade(grade);
    setAdmissionOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenAdmission={handleOpenAdmission} />
      <main className="flex-1">
        <Hero onOpenAdmission={handleOpenAdmission} />
        <AboutPrincipal />
        <AcademicWings onOpenAdmission={handleOpenAdmission} />
        <CampusBento />
        <FeeCalculator onOpenAdmission={handleOpenAdmission} />
        <NoticeBoard />
        <AdmissionsAndDisclosure onOpenAdmission={handleOpenAdmission} />
      </main>
      <ContactFooter onOpenAdmission={handleOpenAdmission} />
      <AdmissionModal
        isOpen={admissionOpen}
        defaultGrade={defaultGrade}
        onClose={() => setAdmissionOpen(false)}
      />
    </div>
  );
}

export default App;
