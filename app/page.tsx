import { HeroPanel } from '@/components/ui/HeroPanel';
import { RegistrationForm } from '@/components/RegistrationForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[1200px] bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col md:flex-row">
        {/* Left side: Hero Panel */}
        <div className="w-full md:w-5/12 shrink-0">
          <HeroPanel />
        </div>
        
        {/* Right side: Form */}
        <div className="w-full md:w-7/12 p-8 sm:p-12 lg:p-16">
          <RegistrationForm />
        </div>
      </div>
    </main>
  );
}
