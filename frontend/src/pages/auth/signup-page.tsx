import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { SignupForm, type SignupValues } from '@/components/auth/signup-form';
import authService from '@/services/auth-service';
import type { ROLE } from '@/types/auth';

const SignupPage = () => {
  const navigate = useNavigate();

  const handleSubmit = async ({ name, email, password, role }: SignupValues) => {
    try {
      await authService.signup(name, email, password, role as ROLE);
      toast.success('Signed up successfully! Please login');
      navigate('/auth/login');
    } catch (err: any) {
      toast.error(err.message || 'Failed to signup.');
    }
  };

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <SignupForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default SignupPage;
