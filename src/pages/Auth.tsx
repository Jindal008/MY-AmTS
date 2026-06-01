import React, { useState } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  updateProfile, 
  sendPasswordResetEmail,
  sendEmailVerification 
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { motion } from 'motion/react';
import { Bus, Mail, Lock, User, ArrowRight, Loader2, AlertCircle, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleForgotPassword = async () => {
    if (!formData.email) {
      setError('Please enter your email address first.');
      return;
    }
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      // Note: If email enumeration protection is ON, this always returns success.
      await sendPasswordResetEmail(auth, formData.email);
      setSuccessMessage('If an account exists for this email, a reset link has been sent. Please check your Inbox and Spam folder.');
    } catch (err: any) {
      console.error("Password reset error:", err);
      // Special handling for common errors
      if (err.code === 'auth/user-not-found') {
        setError('No account found with this email address.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else {
        setError(`Error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const mainAdmin = "admin@amts.guj";
    const userAdmin = "hetpatel10032006@gmail.com";
    const isAdminEmail = formData.email === mainAdmin || formData.email === userAdmin;

    try {
      if (isLogin) {
        let user;
        try {
          const result = await signInWithEmailAndPassword(auth, formData.email, formData.password);
          user = result.user;
        } catch (signInErr: any) {
          console.error("SignIn error:", signInErr.code, signInErr.message);
          
          // If admin doesn't exist, create it automatically with 'admin' password
          if (isAdminEmail && formData.password === "admin" && 
             (signInErr.code === 'auth/user-not-found' || signInErr.code === 'auth/invalid-credential' || signInErr.code === 'auth/invalid-email')) {
            try {
              const result = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
              user = result.user;
              await updateProfile(user, { displayName: "Super Admin" });
              
              const isAdminEmail = user.email === "admin@amts.guj" || user.email === "hetpatel10032006@gmail.com";
              // Create user doc
              await setDoc(doc(db, 'users', user.uid), {
                uid: user.uid,
                fullName: "Super Admin",
                email: user.email,
                role: isAdminEmail ? 'admin' : 'user',
                createdAt: serverTimestamp(),
                favouriteRoutes: [],
                subscribedBuses: []
              });
            } catch (createErr: any) {
              console.error("Auto-create admin error:", createErr);
              throw signInErr; // Fall back to original error if creation fails
            }
          } else {
            throw signInErr;
          }
        }

        const isDriver = ["driver1@gmail.com", "driver2@gmail.com", "driver3@gmail.com"].includes(user.email || "");
        if (user && !user.emailVerified && user.email !== "admin@amts.guj" && user.email !== "hetpatel10032006@gmail.com" && !isDriver) {
          setError('Please verify your email before logging in. Check your inbox.');
          await auth.signOut();
          return;
        }
      } else {
        const { user } = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        await updateProfile(user, { displayName: formData.fullName });
        
        const isDriverEmail = ["driver1@gmail.com", "driver2@gmail.com", "driver3@gmail.com"].includes(user.email || "");

        // Skip verification email for admin@amts.guj 
        if (!isAdminEmail && !isDriverEmail) {
          await sendEmailVerification(user);
        }
        
        // Initial Firestore user creation
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          fullName: formData.fullName,
          email: user.email,
          createdAt: serverTimestamp(),
          role: isAdminEmail ? "admin" : (isDriverEmail ? "driver" : "user"),
          favouriteRoutes: [],
          subscribedBuses: []
        });
        
        if (isAdminEmail || isDriverEmail) {
          setIsLogin(true);
          setSuccessMessage('Registration successful! You can now log in.');
        } else {
          setIsLogin(true);
          await auth.signOut();
          setSuccessMessage('Registration successful! Please check your email to verify your account.');
          setLoading(false);
          return;
        }
      }
      navigate('/');
    } catch (err: any) {
      console.error("Auth error:", err);
      if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        if (isAdminEmail) {
          setError('Incorrect password. If you forgot your admin password, please contact the developer.');
        } else {
          setError('Incorrect email or password. Please try again.');
        }
      } else if (err.code === 'auth/user-not-found') {
        setError('No account found with this email. Please register first.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please login instead.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password should be at least 6 characters.');
      } else {
        setError(err.message || 'An unexpected authentication error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amts-bg py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="inline-flex p-4 bg-amts-primary rounded-3xl mb-4 shadow-xl shadow-amts-primary/20">
            <Bus className="text-white" size={40} />
          </div>
          <h1 className="font-display text-4xl font-black text-gray-900 tracking-tighter uppercase">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-500 mt-2">
            {isLogin ? 'Sign in to access premium AMTS features' : 'Start your smarter commute journey in Ahmedabad'}
          </p>
        </div>

        <div className="bg-white p-6 sm:p-10 rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl border border-amts-primary/5">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-3 text-sm font-medium border border-red-100">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          {successMessage && (
            <div className="mb-6 p-4 bg-green-50 text-green-600 rounded-2xl flex items-center gap-3 text-sm font-medium border border-green-100">
              <Check size={20} />
              {successMessage}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-6">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white outline-none rounded-2xl transition-all"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white outline-none rounded-2xl transition-all"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="Password"
                required
                className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-transparent focus:border-amts-primary/20 focus:bg-white outline-none rounded-2xl transition-all"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs font-bold text-gray-400 hover:text-amts-primary transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}


            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-amts-primary text-white rounded-2xl font-black text-lg shadow-xl shadow-amts-primary/30 hover:bg-amts-primary/95 flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : isLogin ? 'SIGN IN' : 'REGISTER'}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500 font-medium">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-amts-primary font-black uppercase tracking-widest hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
