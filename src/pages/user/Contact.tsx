import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ExternalLink, 
  Send 
} from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

/**
 * Modern contact page with validation and company information.
 */
const Contact = () => {
  const container = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    console.log('Contact inquiry:', data);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    reset();
    alert('Thank you for your message. Our industrial specialists will contact you shortly.');
  };

  useGSAP(() => {
    gsap.from('.contact-element', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <div className="py-24 bg-zinc-950 min-h-screen" ref={container}>
      <Container>
        <SectionTitle
          title="Direct"
          highlight="Inquiry"
          subtitle="Get in touch with our technical consultants for specialized metallurgical sourcing and distribution."
          align="left"
        />

        <div className="mt-16 grid lg:grid-cols-[1fr_450px] gap-20 items-start">
          {/* Contact Form */}
          <div className="contact-element space-y-10">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-zinc-900 border border-zinc-800 p-10 md:p-12 rounded-sm shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 h-full bg-zinc-100" />
               
               <div className="grid md:grid-cols-2 gap-8">
                  <Input 
                    label="Representative Name" 
                    placeholder="Full Name" 
                    error={errors.name?.message}
                    {...register('name')}
                  />
                  <Input 
                    label="Corporate Email" 
                    placeholder="name@company.com" 
                    error={errors.email?.message}
                    {...register('email')}
                  />
               </div>

               <Input 
                  label="Inquiry Subject" 
                  placeholder="Bulk Order / Fabrication Inquiry" 
                  error={errors.subject?.message}
                  {...register('subject')}
               />

               <div className="flex flex-col gap-2">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">Message Details</label>
                  <textarea 
                    className={`bg-zinc-950 border border-zinc-800 text-zinc-100 px-4 py-4 rounded-sm text-sm min-h-[160px] focus:outline-none focus:ring-1 transition-all ${
                      errors.message ? 'ring-1 ring-red-500' : 'focus:ring-zinc-500'
                    }`}
                    placeholder="Specify grade, quantity, and logistics requirements..."
                    {...register('message')}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
               </div>

               <Button 
                type="submit"
                disabled={isSubmitting}
                size="lg" 
                className="w-full py-5 text-lg uppercase tracking-tight font-black flex gap-4 mt-4"
               >
                 {isSubmitting ? 'Submitting...' : 'Send Inquiry Notice'} <Send size={20} />
               </Button>
            </form>
          </div>

          {/* Info Sidebar */}
          <aside className="space-y-12 order-last lg:order-none">
            <div className="contact-element space-y-10">
               <div>
                  <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8 flex items-center gap-3">
                    <MapPin className="text-zinc-600 w-5 h-5" /> Locations
                  </h4>
                  <div className="space-y-6">
                    <div>
                      <p className="text-zinc-100 font-bold uppercase tracking-tight text-sm">Headquarters (Mumbai)</p>
                      <p className="text-zinc-500 text-sm font-medium mt-1 leading-relaxed">
                        12th Floor, Metallux Tower, Maharashtra 400051
                      </p>
                    </div>
                    <div>
                      <p className="text-zinc-100 font-bold uppercase tracking-tight text-sm">Manufacturing Hub (Pune)</p>
                      <p className="text-zinc-500 text-sm font-medium mt-1 leading-relaxed">
                        Gate No 43, MIDC Industrial Area, Chakan
                      </p>
                    </div>
                  </div>
               </div>

               <div>
                 <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8 flex items-center gap-3">
                    <Phone className="text-zinc-600 w-5 h-5" /> Communication
                  </h4>
                  <div className="space-y-4">
                     <a href="tel:+91225550192" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group">
                        <div className="w-8 h-8 bg-zinc-900 border border-zinc-800 rounded-sm flex items-center justify-center shrink-0">
                           <Phone size={14} className="group-hover:rotate-12 transition-transform" />
                        </div>
                        <span className="text-sm font-medium tracking-tight">+91 022 555 0192 (Bulk Orders)</span>
                     </a>
                     <a href="mailto:sales@rautsteel.com" className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors group">
                        <div className="w-8 h-8 bg-zinc-900 border border-zinc-800 rounded-sm flex items-center justify-center shrink-0">
                           <Mail size={14} className="group-hover:scale-110 transition-transform" />
                        </div>
                        <span className="text-sm font-medium tracking-tight">sales@rautsteel.com</span>
                     </a>
                  </div>
               </div>

               <div>
                  <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8 flex items-center gap-3">
                    <Clock className="text-zinc-600 w-5 h-5" /> Distribution Hours
                  </h4>
                  <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-sm space-y-4">
                     <div className="flex justify-between text-xs">
                        <span className="text-zinc-600 font-bold uppercase tracking-widest">Mon - Fri</span>
                        <span className="text-zinc-300 font-bold tracking-tight">08:00 AM - 10:00 PM</span>
                     </div>
                     <div className="flex justify-between text-xs">
                        <span className="text-zinc-600 font-bold uppercase tracking-widest">Saturday</span>
                        <span className="text-zinc-300 font-bold tracking-tight">09:00 AM - 06:00 PM</span>
                     </div>
                     <div className="flex justify-between text-xs">
                        <span className="text-zinc-600 font-bold uppercase tracking-widest">Sunday</span>
                        <span className="text-red-900/50 font-bold uppercase tracking-tighter">Emergency Only</span>
                     </div>
                  </div>
               </div>

               <div className="pt-10 border-t border-zinc-900 flex justify-between items-center">
                  <span className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">Social Feed Integration</span>
                  <a href="#" className="p-2 bg-zinc-900 rounded-sm text-zinc-500 hover:text-white transition-colors"><ExternalLink size={16} /></a>
               </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
};

export default Contact;
