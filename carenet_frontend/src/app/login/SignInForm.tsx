"use client";

import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { authStore } from "../store/auth-result.store";
import { signInRequest } from "../client/anonymous/client";
import { SignInForm } from "../dto/common";
import careImg from "../login/care.jpg";
import { useRef, useState, useEffect } from "react";
import { Eye, EyeOff, LogIn, Sparkles, Heart } from "lucide-react";

export default function SignInPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignInForm>();
  const { setAuth } = authStore();

  const imageRef = useRef<HTMLDivElement>(null);
  const [formHeight, setFormHeight] = useState<number | undefined>(undefined);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    if (imageRef.current) {
      setFormHeight(imageRef.current.clientHeight);
    }
  }, []);

  async function signIn(form: SignInForm) {
    try {
      setLoginError(null);
      const result = await signInRequest(form);
      if (result) {
        setAuth(result);
        router.push(`/${String(result.role).toLowerCase()}`);
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Invalid email or password.";
      setLoginError(errorMessage);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        
        {/* Left Section - Brand & Image */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div ref={imageRef} className="w-full max-w-2xl">
            <div className="relative">
              <Image 
                src={careImg} 
                alt="CareNet Community" 
                className="rounded-3xl shadow-2xl object-cover w-full h-[500px] transform hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
              
              {/* Floating Brand Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-md opacity-70"></div>
                    <Heart className="relative bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2 rounded-2xl shadow-lg" size={32} />
                    <Sparkles className="absolute -top-1 -right-1 text-yellow-400" size={12} fill="currentColor" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    CareNet
                  </h1>
                </div>
                <p className="text-gray-600 text-sm md:text-base font-medium">
                  Join our community of compassionate donors and make a real difference in people's lives
                </p>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-blue-100">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-2">
                <Heart className="text-blue-600" size={20} />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">Trusted Community</h3>
              <p className="text-gray-600 text-xs mt-1">Verified campaigns</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-purple-100">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-2">
                <Sparkles className="text-purple-600" size={20} />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">Instant Impact</h3>
              <p className="text-gray-600 text-xs mt-1">Real-time donations</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-green-100">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-2">
                <LogIn className="text-green-600" size={20} />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">Secure Access</h3>
              <p className="text-gray-600 text-xs mt-1">Protected data</p>
            </div>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="flex-1 max-w-md w-full">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 overflow-hidden transform hover:shadow-3xl transition-all duration-500">
            
            {/* Form Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-2">
                Welcome Back
              </h2>
              <p className="text-blue-100 text-lg">
                Sign in to your CareNet account
              </p>
            </div>

            {/* Form Content */}
            <div className="p-8">
              {loginError && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm flex items-center gap-2 animate-shake">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-red-500 text-sm">!</span>
                  </div>
                  {loginError}
                </div>
              )}

              <form onSubmit={handleSubmit(signIn)} className="space-y-6">
                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                      {...register("email", { 
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Please enter a valid email address"
                        }
                      })}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                      <span>•</span>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white pr-12"
                      {...register("password", { 
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters"
                        }
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                      <span>•</span>
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    Remember me
                  </label>
                  <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                    Forgot password?
                  </Link>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Signing In...
                    </>
                  ) : (
                    <>
                      <LogIn size={20} />
                      Sign In to CareNet
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="my-8 flex items-center">
                <div className="flex-1 border-t border-gray-200"></div>
                <span className="px-4 text-sm text-gray-500">or</span>
                <div className="flex-1 border-t border-gray-200"></div>
              </div>

              {/* Sign Up Link */}
              <div className="text-center">
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <Link 
                    href="/register" 
                    className="font-semibold text-blue-600 hover:text-blue-700 transition-colors underline hover:no-underline"
                  >
                    Create one here
                  </Link>
                </p>
              </div>
            </div>

            {/* Form Footer */}
            <div className="bg-gray-50/50 border-t border-gray-100 p-4 text-center">
              <p className="text-xs text-gray-500">
                By signing in, you agree to our{" "}
                <Link href="/terms" className="text-blue-600 hover:text-blue-700">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}