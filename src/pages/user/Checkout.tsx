import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useCartStore } from '../../store/useCartStore';
import { 
  ChevronLeft, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  Lock 
} from 'lucide-react';

const checkoutSchema = z.object({
  fullName: z.string().min(3, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  address: z.string().min(10, 'Complete shipping address is required'),
  city: z.string().min(2, 'City is required'),
  pincode: z.string().regex(/^\d{6}$/, 'Invalid 6-digit Pincode'),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

/**
 * Functional checkout page with form validation and order summary.
 */
const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = async (data: CheckoutFormData) => {
    console.log('Order submitted:', data);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    clearCart();
    navigate('/order-success');
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="py-24 bg-zinc-950 min-h-screen">
      <Container>
        <Link 
          to="/cart" 
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors uppercase tracking-widest text-xs font-black mb-12"
        >
          <ChevronLeft size={16} /> Return To Cart
        </Link>

        <SectionTitle
          title="Secure"
          highlight="Checkout"
          subtitle="Complete your metallurgical order by providing specialized delivery information."
          align="left"
        />

        <div className="mt-16 grid lg:grid-cols-[1fr_400px] gap-16 items-start">
          {/* Shipping Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
            <div className="space-y-8">
              <h3 className="text-xl font-black uppercase tracking-widest text-white flex items-center gap-3">
                <Truck className="text-zinc-600" /> Shipping Details
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  placeholder="John Doe"
                  error={errors.fullName?.message}
                  {...register('fullName')}
                />
                <Input
                  label="Email Address"
                  placeholder="john@construction.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Mobile Number"
                  placeholder="+91 99999 00000"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
                <Input
                  label="Pincode"
                  placeholder="400001"
                  error={errors.pincode?.message}
                  {...register('pincode')}
                />
              </div>

              <Input
                label="Complete Distribution Address"
                placeholder="Unit No, Building/Street Name..."
                error={errors.address?.message}
                {...register('address')}
              />

              <Input
                label="City / Hub"
                placeholder="Mumbai"
                error={errors.city?.message}
                {...register('city')}
              />
            </div>

            <div className="space-y-8 pt-10 border-t border-zinc-900">
               <h3 className="text-xl font-black uppercase tracking-widest text-white flex items-center gap-3">
                <CreditCard className="text-zinc-600" /> Payment Selection
              </h3>
              
              <div className="space-y-4">
                 <div className="p-4 bg-zinc-900 border border-zinc-100/10 rounded-sm flex items-center gap-4 group cursor-pointer hover:border-zinc-100/30 transition-all">
                    <div className="w-5 h-5 rounded-full border-4 border-zinc-100 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-black uppercase tracking-widest text-white">Bank Transfer / NEFT</p>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Recommended for bulk orders</p>
                    </div>
                 </div>
                 
                 <div className="p-4 bg-zinc-900 border border-zinc-900 rounded-sm flex items-center gap-4 opacity-40 cursor-not-allowed">
                    <div className="w-5 h-5 rounded-full border border-zinc-800 flex-shrink-0" />
                    <p className="text-sm font-black uppercase tracking-widest text-zinc-600">Credit / Debit Card (Offline Only)</p>
                 </div>
              </div>
            </div>

            <Button 
                type="submit"
                size="lg" 
                disabled={isSubmitting}
                className="w-full py-5 text-lg uppercase tracking-tight font-black flex gap-4 mt-8"
              >
                {isSubmitting ? 'Processing Order...' : 'Place Secure Order'} <ShieldCheck size={20} />
              </Button>
          </form>

          {/* Sidebar Summary */}
          <aside className="sticky top-32 space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-sm">
                <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Order Contents</h4>
                <div className="space-y-6 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar mb-8">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                       <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 shrink-0 rounded-sm overflow-hidden">
                          <img src={item.image} className="w-full h-full object-cover grayscale opacity-50" />
                       </div>
                       <div className="flex-grow">
                          <p className="text-white text-xs font-black uppercase tracking-tight line-clamp-1">{item.name}</p>
                          <p className="text-zinc-600 text-[10px] font-bold">Qty: {item.quantity} MT</p>
                       </div>
                       <p className="text-white text-xs font-black">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-zinc-800 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-bold uppercase tracking-widest">Subtotal</span>
                    <span className="text-white font-bold">₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-bold uppercase tracking-widest">Tax (18% GST)</span>
                    <span className="text-white font-bold">₹{(totalPrice * 0.18).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                    <span className="text-sm font-black uppercase tracking-widest text-zinc-500">Grand Total</span>
                    <span className="text-xl font-black text-white">₹{(totalPrice * 1.18).toLocaleString()}</span>
                  </div>
                </div>
            </div>

            <div className="flex flex-col gap-4 text-center">
               <div className="flex items-center justify-center gap-2 text-zinc-600">
                  <Lock size={12} /> <span className="text-[10px] font-bold uppercase tracking-widest">End-To-End Encrypted Secure Checkout</span>
               </div>
               <p className="text-[10px] text-zinc-700 font-bold uppercase tracking-tight px-8">
                By placing an order, you agree to our Metallurgical Terms of Supply and Industrial Refund Policy.
               </p>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
};

export default Checkout;
