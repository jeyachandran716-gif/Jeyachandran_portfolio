/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeDivider } from './components/MarqueeDivider';
import { SkillsSection } from './components/SkillsSection';
import { EducationAboutSection } from './components/EducationAboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F3EB] text-[#1D2636]">
      <Navbar />
      <main>
        <Hero />
        <MarqueeDivider />
        <SkillsSection />
        <EducationAboutSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
