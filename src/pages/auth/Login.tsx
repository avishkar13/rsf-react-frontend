import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { InputField } from '../../components/auth/InputField';
import { useAuthStore } from '../../store/useAuthStore';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

const loginSchema = z.object({
  email: z.string().email('INVALID EMAIL ADDRESS'),
  password: z.string().min(6, 'PASSWORD MUST BE AT LEAST 6 CHARACTERS'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const authRef = useRef<HTMLDivElement>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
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

  const onSubmit = async (data: LoginFormValues) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    login({ id: '1', name: 'DEMO USER', email: data.email });
    navigate('/');
  };

  return (
    <AuthLayout 
      title="Access Dashboard" 
      subtitle="Connect with our premium industrial inventory and manage your steel requirements seamlessly."
    >
      <div ref={authRef} className="space-y-10">
        <div className="auth-stagger space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 clay-surface bg-blue-500/5 rounded-full border border-blue-500/10">
             <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Secure Node</span>
          </div>
          <h2 className="text-4xl font-black text-zinc-100 uppercase tracking-tight">Login</h2>
          <p className="text-zinc-400 font-bold text-xs uppercase tracking-widest leading-relaxed">
            Enter your credentials to access your <br />private procurement portal
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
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

          <div className="auth-stagger">
            <InputField
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              variant="light"
              error={errors.password?.message}
              {...register('password')}
            />
            <div className="flex justify-end mt-3">
              <Link to="#" className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-blue-600 transition-colors">
                Forgot Password?
              </Link>
            </div>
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
                  Connect Session <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform text-blue-600" />
                </>
              )}
            </button>
          </div>
        </form>

        <p className="auth-stagger text-center text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 pt-6">
          New to Raut Steel?{' '}
          <Link to="/signup" className="text-blue-600 hover:underline font-black">
            Register System Identity
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
