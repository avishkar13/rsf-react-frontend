import { Link } from 'react-router-dom';
import { Container } from '../../components/layout/Container';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';

/**
 * Branded 404 error page.
 */
const NotFound = () => {
  return (
    <div className="py-24 min-h-screen flex items-center justify-center">
      <Container className="max-w-2xl text-center">
        <div className="w-24 h-24 clay-surface rounded-full flex items-center justify-center mx-auto mb-12 scale-110 shadow-lg">
           <AlertTriangle className="text-[#a1b2c3] w-12 h-12" />
        </div>

        <h1 className="text-8xl md:text-9xl font-black uppercase tracking-tighter text-[#18181a] leading-none mb-8 drop-shadow-sm">
          404
        </h1>
        
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-6">
          System <span className="text-[#a1b2c3]">Error.</span>
        </h2>
        
        <p className="text-zinc-400 text-lg font-medium tracking-tight max-w-md mx-auto leading-relaxed mb-12">
          The requested product or page does not exist in our distribution database.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
           <Link to="/">
             <Button size="lg" className="px-12 uppercase tracking-tighter font-black flex gap-4 group">
               <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" /> Return To Safety
             </Button>
           </Link>
           <Link to="/contact" className="text-zinc-600 hover:text-white transition-colors text-xs font-black uppercase tracking-widest">
             Report Broken Link
           </Link>
        </div>
      </Container>
    </div>
  );
};

export default NotFound;
