import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Wand2, Video, Zap, Check, ArrowRight, Play } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-32 pb-20 md:px-6 md:pt-40 md:pb-32">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-slate-950 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-950 to-slate-950" />
        
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl animate-float" />
        <div className="absolute top-40 right-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300 border border-purple-500/20">
                <Sparkles className="h-4 w-4" />
                AI-Powered Video Creation
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Create Stunning{' '}
                <span className="text-gradient">Animated Videos</span>{' '}
                in Minutes
              </h1>
              
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Transform your ideas into professional animated videos with AI. Simply describe your character and scenario, and watch as our AI brings your vision to life.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  href="/create" 
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-8 py-4 text-base font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
                >
                  Start Creating Free
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link 
                  href="#demo" 
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                >
                  <Play className="h-5 w-5" />
                  Watch Demo
                </Link>
              </div>
              
              <div className="flex flex-wrap gap-8 justify-center lg:justify-start text-sm">
                <div className="flex items-center gap-2 text-slate-400">
                  <Check className="h-5 w-5 text-green-400" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Check className="h-5 w-5 text-green-400" />
                  Free trial included
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Check className="h-5 w-5 text-green-400" />
                  Cancel anytime
                </div>
              </div>
            </div>
            
            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden glass-card p-2 animate-glow">
                <Image
                  src="/hero_video_creation_1769951991964.png"
                  alt="AI-powered character creation interface showing customization options"
                  width={1200}
                  height={800}
                  className="rounded-xl w-full h-auto"
                  priority
                />
              </div>
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 glass-card p-4 hidden md:block">
                <div className="text-3xl font-bold text-gradient">10K+</div>
                <div className="text-sm text-slate-400">Videos Created</div>
              </div>
              <div className="absolute -top-6 -right-6 glass-card p-4 hidden md:block">
                <div className="text-3xl font-bold text-gradient">4.9★</div>
                <div className="text-sm text-slate-400">User Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 md:px-6 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300 border border-cyan-500/20">
              <Zap className="h-4 w-4" />
              Powerful Features
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Everything You Need to Create{' '}
              <span className="text-gradient">Amazing Videos</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Our AI-powered platform provides all the tools you need to bring your creative vision to life
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="group glass-card p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600">
                <Wand2 className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold">AI Character Creation</h3>
              <p className="text-slate-400 leading-relaxed">
                Describe your character with simple prompts and watch as our AI generates unique, detailed 3D characters tailored to your vision.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group glass-card p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 cursor-pointer">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-cyan-600">
                <Video className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold">Automated Animation</h3>
              <p className="text-slate-400 leading-relaxed">
                Our AI automatically generates smooth, professional animations based on your scenario, saving you hours of manual work.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group glass-card p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20 cursor-pointer">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold">Scenario Generation</h3>
              <p className="text-slate-400 leading-relaxed">
                Create compelling storylines and movements with AI-powered scenario generation that understands context and emotion.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group glass-card p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500">
                <Zap className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold">Lightning Fast</h3>
              <p className="text-slate-400 leading-relaxed">
                Generate professional-quality videos in minutes, not hours. Our optimized AI pipeline ensures rapid processing.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group glass-card p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 cursor-pointer">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-500">
                <Video className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold">HD Export</h3>
              <p className="text-slate-400 leading-relaxed">
                Export your videos in stunning 4K quality with customizable formats perfect for any platform or use case.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="group glass-card p-8 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/20 cursor-pointer">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <h3 className="mb-3 text-xl font-bold">Easy Customization</h3>
              <p className="text-slate-400 leading-relaxed">
                Fine-tune every aspect of your video with intuitive controls. Adjust timing, movements, and styles with ease.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-4 py-20 md:px-6 md:py-32 bg-gradient-to-b from-slate-950 via-purple-950/10 to-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Create Videos in{' '}
              <span className="text-gradient">3 Simple Steps</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Our streamlined process makes video creation accessible to everyone
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative text-center">
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mb-3 text-2xl font-bold">Describe Your Character</h3>
              <p className="text-slate-400 leading-relaxed">
                Use simple text prompts to describe how your character should look. Our AI understands natural language and creates detailed 3D models.
              </p>
              {/* Connector Line */}
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent" />
            </div>

            {/* Step 2 */}
            <div className="relative text-center">
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mb-3 text-2xl font-bold">Define the Scenario</h3>
              <p className="text-slate-400 leading-relaxed">
                Tell us what actions and movements you want. Our AI generates realistic animations that match your storyline perfectly.
              </p>
              {/* Connector Line */}
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="mb-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-pink-600 text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mb-3 text-2xl font-bold">Export & Share</h3>
              <p className="text-slate-400 leading-relaxed">
                Review, customize, and export your video in high quality. Share directly to social media or download for later use.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link 
              href="/create" 
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-8 py-4 text-base font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
            >
              Try It Now - It's Free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="px-4 py-20 md:px-6 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              See What's{' '}
              <span className="text-gradient">Possible</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Explore videos created by our community using VideoForge AI
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Example 1 */}
            <div className="group glass-card overflow-hidden transition-all hover:scale-105 cursor-pointer">
              <div className="relative aspect-video bg-gradient-to-br from-purple-900/20 to-cyan-900/20">
                <Image
                  src="/feature_character_animation_1769952008632.png"
                  alt="Example of AI-generated character animation showing multiple movement poses"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <Play className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Dynamic Action Sequence</h3>
                <p className="text-slate-400">
                  AI-generated character performing complex movements with smooth transitions
                </p>
              </div>
            </div>

            {/* Example 2 */}
            <div className="group glass-card overflow-hidden transition-all hover:scale-105 cursor-pointer">
              <div className="relative aspect-video bg-gradient-to-br from-cyan-900/20 to-pink-900/20">
                <Image
                  src="/feature_prompt_based_1769952025064.png"
                  alt="AI prompt interface showing character creation from text description"
                  width={800}
                  height={450}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <Play className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Prompt-Based Creation</h3>
                <p className="text-slate-400">
                  Transform simple text descriptions into fully animated characters
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 md:px-6 md:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600 p-1">
            <div className="relative rounded-3xl bg-slate-950 p-12 md:p-16 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10" />
              <div className="relative space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Ready to Create Your First{' '}
                  <span className="text-gradient">AI Video</span>?
                </h2>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                  Join thousands of creators who are already using VideoForge AI to bring their ideas to life
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Link 
                    href="/signup" 
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-8 py-4 text-base font-semibold text-white transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
                  >
                    Get Started Free
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                  >
                    Contact Sales
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
