import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Progress } from '../components/ui/progress';
import { Chrome, Apple, ArrowRight, ArrowLeft, Check } from 'lucide-react';

type FormData = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  company: string;
  role: string;
};

export function SignupForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    company: '',
    role: ''
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const validateStep = (form: FormData = formData, whichStep = step) => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (whichStep === 1) {
      if (!form.fullName.trim()) newErrors.fullName = 'Full name is required.';
      if (!form.email.trim()) newErrors.email = 'Email is required.';
      else if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Invalid email address.';
    }
    if (whichStep === 2) {
      if (!form.password) newErrors.password = 'Password is required.';
      else if (form.password.length < 8) newErrors.password = 'Password must be at least 8 characters.';
      if (!form.confirmPassword) newErrors.confirmPassword = 'Please confirm your password.';
      else if (form.password !== form.confirmPassword)
        newErrors.confirmPassword = 'Passwords do not match.';
    }
    // Step 3: optional, can add rules if needed
    return newErrors;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      setErrors(validateStep(updated, step));
      return updated;
    });
  };

  const handleNext = () => {
    const stepErrors = validateStep(formData, step);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0 && step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allErrors = validateStep(formData, step);
    setErrors(allErrors);
    if (Object.keys(allErrors).length === 0) {
      console.log('Form submitted:', formData);
      // Handle form submission
    }
  };

  const handleSocialSignup = (provider: string) => {
    console.log(`Sign up with ${provider}`);
    // Handle social signup
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-8">
        <h1 className="mb-2">Create your account</h1>
        <p className="text-slate-600">Join us and start your journey today</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-slate-600">Step {step} of {totalSteps}</span>
          <span className="text-sm text-slate-600">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-6 mb-8">
                <h2 className="text-slate-900">Personal Information</h2>
                
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('fullName', e.target.value)}
                    required
                    aria-invalid={!!errors.fullName}
                  />
                  {errors.fullName && (<p className="mt-1 text-xs text-red-600">{errors.fullName}</p>)}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('email', e.target.value)}
                    required
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (<p className="mt-1 text-xs text-red-600">{errors.email}</p>)}
                </div>
              </div>

              <Button
                type="button"
                onClick={handleNext}
                className="w-full"
                disabled={!!errors.fullName || !!errors.email || !formData.fullName || !formData.email}
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-slate-500">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialSignup('Google')}
                  className="w-full"
                >
                  <Chrome className="mr-2 h-4 w-4" />
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialSignup('Apple')}
                  className="w-full"
                >
                  <Apple className="mr-2 h-4 w-4" />
                  Apple
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-6 mb-8">
                <h2 className="text-slate-900">Secure Your Account</h2>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('password', e.target.value)}
                    required
                    aria-invalid={!!errors.password}
                  />
                  {errors.password && (<p className="mt-1 text-xs text-red-600">{errors.password}</p>)}
                  <p className="text-sm text-slate-500">Must be at least 8 characters</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('confirmPassword', e.target.value)}
                    required
                    aria-invalid={!!errors.confirmPassword}
                  />
                  {errors.confirmPassword && (<p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>)}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={handleBack}
                  variant="outline"
                  className="w-32"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handleNext}
                  className="flex-1"
                  disabled={!!errors.password || !!errors.confirmPassword || !formData.password || !formData.confirmPassword || formData.password !== formData.confirmPassword}
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-6 mb-8">
                <h2 className="text-slate-900">Tell Us About Yourself</h2>
                
                <div className="space-y-2">
                  <Label htmlFor="company">Company Name (Optional)</Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder="Acme Inc."
                    value={formData.company}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('company', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Your Role (Optional)</Label>
                  <Input
                    id="role"
                    type="text"
                    placeholder="Product Designer"
                    value={formData.role}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('role', e.target.value)}
                  />
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <p className="text-sm text-slate-600">
                    By creating an account, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={handleBack}
                  variant="outline"
                  className="w-32"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1"
                >
                  <Check className="mr-2 h-4 w-4" />
                  Create Account
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>

      <p className="text-center text-sm text-slate-600 mt-8">
        Already have an account?{' '}
        <a href="#" className="text-blue-600 hover:underline">
          Sign in
        </a>
      </p>
    </div>
  );
}