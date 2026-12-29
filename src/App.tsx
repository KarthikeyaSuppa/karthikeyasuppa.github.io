import { NavBar } from './components/NavBar';
import { OpeningCut } from './components/OpeningCut';
import { SystemMap } from './components/SystemMap';
import { ExperienceSpread } from './components/ExperienceSpread';
import { QuillnightCut } from './components/QuillnightCut';
import { GringottsCut } from './components/GringottsCut';
import { MilkyShellCut } from './components/MilkyShellCut';
import { FiniCut } from './components/FiniCut';
import { LwmsCut } from './components/LwmsCut';
import { ArchiveSection } from './components/ArchiveSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ClosingCut } from './components/ClosingCut';

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <OpeningCut />
        <div className="cut-divider" aria-hidden="true" />
        <SystemMap />
        <ExperienceSpread />
        <QuillnightCut />
        <GringottsCut />
        <MilkyShellCut />
        <FiniCut />
        <LwmsCut />
        <ArchiveSection />
        <CredentialsSection />
      </main>
      <ClosingCut />
    </>
  );
}
