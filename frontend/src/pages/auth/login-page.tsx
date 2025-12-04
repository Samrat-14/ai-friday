import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { LoginForm, type LoginValues } from '@/components/auth/login-form';
import { useAuth } from '@/contexts/auth-context';
import authService from '@/services/auth-service';
import type { ROLE } from '@/types/auth';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  // TODO: unmock login
  // const handleSubmit = async ({ email, password, role }: LoginValues) => {
  const handleSubmit = async () => {
    try {
      // const { token, user } = await authService.login(email, password, role as ROLE);
      // login(user, token);
      login({ username: 'Moon Knight' }, crypto.randomUUID());
      toast.success('Logged in successfully!');
      navigate('/');
    } catch (err: any) {
      toast.error(err.message || 'Failed to login.');
    }
  };

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default LoginPage;
