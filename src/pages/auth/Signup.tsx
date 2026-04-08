import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, User, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { InputField } from '../../components/auth/InputField';
import { useAuthStore } from '../../store/useAuthStore';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

const signupSchema = z.object({
  name: z.string().min(2, 'NAME MUST BE AT LEAST 2 CHARACTERS'),
  email: z.string().email('INVALID EMAIL ADDRESS'),
  password: z.string().min(6, 'PASSWORD MUST BE AT LEAST 6 CHARACTERS'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "PASSWORDS DON'T MATCH",
  path: ["confirmPassword"],
});

type SignupFormValues = z.infer<typeof signupSchema>;

const Signup = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const authRef = useRef<HTMLDivElement>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from('.auth-stagger', {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2
    });
  }, { scope: authRef });

  const onSubmit = async (data: SignupFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    login({ id: '1', name: data.name, email: data.email });
    navigate('/');
  };

  return (
    <AuthLayout 
      title="Create Account" 
      subtitle="Join Raut Steel's ecosystem. Securely manage your metallurgical inventory and order history with our industrial blockchain tracking."
    >
      <div ref={authRef} className="space-y-10">
        <div className="auth-stagger space-y-4">
           <div className="inline-flex items-center gap-2 px-4 py-1.5 clay-surface bg-blue-500/5 rounded-full border border-blue-500/10">
             <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Identity Registry</span>
          </div>
          <h2 className="text-4xl font-black text-zinc-100 uppercase tracking-tight">Register</h2>
          <p className="text-zinc-400 font-bold text-xs uppercase tracking-widest leading-relaxed">
            Initialize your industrial identity <br />within the Raut Steel distribution network
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="auth-stagger">
            <InputField
              label="Full Name"
              type="text"
              placeholder="John Doe"
              icon={User}
              variant="light"
              error={errors.name?.message}
              {...register('name')}
            />
          </div>

          <div className="auth-stagger">
            <InputField
              label="Email Address"
              type="email"
              placeholder="name@company.com"
              icon={Mail}
              variant="light"
              error={errors.email?.message}
              {...register('email')}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auth-stagger">
            <InputField
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              variant="light"
              error={errors.password?.message}
              {...register('password')}
            />
            <InputField
              label="Confirm"
              type="password"
              placeholder="••••••••"
              icon={ShieldCheck}
              variant="light"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
          </div>

          <div className="auth-stagger pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-5 clay-btn flex items-center justify-center gap-4 active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100 transition-all font-black uppercase tracking-[0.2em] text-sm group"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin text-blue-600" size={22} />
              ) : (
                <>
                  Initialize Account <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform text-blue-600" />
                </>
              )}
            </button>
          </div>
        </form>

        <p className="auth-stagger text-center text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
          Already verified?{' '}
          <Link to="/login" className="text-blue-600 hover:underline font-black">
            Launch Existing Session
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Signup;
