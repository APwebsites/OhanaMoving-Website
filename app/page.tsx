'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Home as HomeIcon,
  Wrench,
  Star,
  Phone,
  Truck,
  Shield,
  DollarSign,
  Heart,
  Package,
  Award,
  MapPin,
  Clock,
  ChevronRight,
  PhoneCall,
  Quote,
  Facebook,
  Instagram,
  Mail,
} from 'lucide-react';

import { LimelightNav, NavItem } from '@/components/ui/limelight-nav';
import { LocationMap } from '@/components/ui/expand-map';
import { FeatureCard, FeatureType } from '@/components/ui/grid-feature-cards';
import { MorphingText } from '@/components/ui/morphing-text';
import { Button } from '@/components/ui/button';
import { InfiniteSlider } from '@/components/ui/infinite-slider';

// ─── Data ──────────────────────────────────────────────────────────────────

const navItems: NavItem[] = [
  {
    id: 'home',
    icon: <HomeIcon className="w-5 h-5" />,
    label: 'Home',
    href: '#home',
  },
  {
    id: 'services',
    icon: <Wrench className="w-5 h-5" />,
    label: 'Services',
    href: '#services',
  },
  {
    id: 'reviews',
    icon: <Star className="w-5 h-5" />,
    label: 'Reviews',
    href: '#reviews',
  },
  {
    id: 'contact',
    icon: <Phone className="w-5 h-5" />,
    label: 'Contact',
    href: '#contact',
  },
];

const morphingTexts = [
  'Local Moves',
  'Long Distance',
  'Storage Solutions',
  'Commercial Moves',
  'Packing Services',
  'Your New Home',
];

type LucideIcon = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const features: FeatureType[] = [
  {
    title: 'Fast & Efficient',
    icon: Truck as LucideIcon,
    description:
      'We specialize in speedy moves without cutting corners. Your time is precious — we respect it.',
  },
  {
    title: 'Fully Insured',
    icon: Shield as LucideIcon,
    description:
      'Licensed and insured for residential and commercial moves. Your belongings are always protected.',
  },
  {
    title: 'Affordable Rates',
    icon: DollarSign as LucideIcon,
    description:
      'Transparent, upfront pricing with no hidden fees. We quote honestly so you can move confidently.',
  },
  {
    title: 'Family Owned',
    icon: Heart as LucideIcon,
    description:
      '"Ohana" means family. We treat every customer like one — with care, trust, and genuine attention.',
  },
  {
    title: 'Storage Available',
    icon: Package as LucideIcon,
    description:
      'Need a place for your items? We offer flexible storage solutions with and without long-term commitments.',
  },
  {
    title: '4.9★ Rated',
    icon: Award as LucideIcon,
    description:
      'Over 232 Google reviews averaging 4.9 stars. Our reputation is built on every move we make.',
  },
];

const reviews = [
  {
    name: 'G. Harrison',
    rating: 5,
    text: 'Awesome move with these guys. They are professional, hardworking, and upfront on pricing. They wrapped my furniture with care and did not have any damage!',
    avatar: 'G',
  },
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'They were able to disassemble and assemble my mechanical bed, jewelry case, and sofa. They wrapped my all glass display cabinets and glass desk perfectly.',
    avatar: 'S',
  },
  {
    name: 'Roberto L.',
    rating: 5,
    text: 'Best movers in Central Florida! Punctual, professional, and handled our move with extreme care. The whole process was smooth from start to finish.',
    avatar: 'R',
  },
  {
    name: 'Jennifer K.',
    rating: 5,
    text: 'Second time using Ohana and they never disappoint. The crew is amazing — friendly, fast, and careful with everything. Highly recommend to anyone moving in Florida.',
    avatar: 'J',
  },
];

const trustBadges = [
  'Licensed & Insured',
  '232+ Five-Star Reviews',
  'Family Owned & Operated',
  'Serving Central Florida',
  'Residential & Commercial',
  'Storage Solutions Available',
  '386-215-4927',
  'Free Quotes',
];

// ─── Animation helper ─────────────────────────────────────────────────────

function AnimatedSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Stars component ─────────────────────────────────────────────────────

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623]" />
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────

export default function Home() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* ── HEADER ─────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo / Brand */}
          <motion.div
            className="flex items-center gap-2.5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-md">
              <Truck className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-display font-bold text-primary leading-none text-[15px]">Ohana Moving</p>
              <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Company LLC</p>
            </div>
          </motion.div>

          {/* Desktop Nav — LimelightNav (Component 1) */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <LimelightNav
              items={navItems}
              className="bg-card/90 backdrop-blur-md border-border/60 shadow-lg"
              limelightClassName="bg-accent"
            />
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Button asChild variant="coral" size="sm" className="gap-2 shadow-lg shadow-accent/20">
              <a href="tel:3862154927">
                <PhoneCall className="w-3.5 h-3.5" />
                386-215-4927
              </a>
            </Button>
          </motion.div>

          {/* Mobile Nav */}
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <LimelightNav
              items={navItems}
              className="bg-card/90 backdrop-blur-md border-border/60 shadow-lg scale-90"
              limelightClassName="bg-accent"
            />
          </motion.div>
        </div>
      </header>

      {/* ── HERO SECTION ───────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-[100vh] flex flex-col items-center justify-center pt-28 pb-16 px-4 overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 bg-warm-gradient" />
        <div className="absolute inset-0 bg-hero-texture" />

        {/* Decorative circles */}
        <div className="absolute top-20 right-[-5%] w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-10 left-[-5%] w-80 h-80 rounded-full bg-primary/5 blur-3xl" />

        {/* Decorative vertical lines */}
        <div className="absolute inset-y-0 left-8 w-px bg-gradient-to-b from-transparent via-border to-border hidden lg:block" />
        <div className="absolute inset-y-0 right-8 w-px bg-gradient-to-b from-transparent via-border to-border hidden lg:block" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-1.5 shadow-sm mb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-[#F5A623] text-[#F5A623]" />
              ))}
            </div>
            <span className="text-xs font-medium text-foreground/80">4.9 · 232 Reviews on Google</span>
            <span className="block h-4 border-l border-border" />
            <span className="text-xs text-muted-foreground">Deltona, FL</span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary tracking-tight leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Your Family&apos;s Move,
            <br />
            <span className="text-accent italic">Our Promise.</span>
          </motion.h1>

          {/* Morphing text (Component 5) */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <p className="text-muted-foreground text-sm font-medium tracking-widest uppercase mb-2">
              Specializing In
            </p>
            <MorphingText
              texts={morphingTexts}
              className="text-[2.2rem] sm:text-[2.8rem] md:text-[3.5rem] h-14 md:h-20 text-primary/80"
            />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            Family-owned movers in Central Florida — affordable rates,
            professional staff, and the care your home deserves.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Button asChild variant="coral" size="lg" className="gap-2 shadow-xl shadow-accent/25 text-base font-semibold w-full sm:w-auto">
              <a href="tel:3862154927">
                <PhoneCall className="w-4 h-4" />
                Call for a Free Quote
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
              <a href="#services">
                Explore Services
                <ChevronRight className="w-4 h-4" />
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <motion.div
            className="w-px h-12 bg-gradient-to-b from-transparent to-border"
            animate={{ scaleY: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Scroll</p>
        </motion.div>
      </section>

      {/* ── TRUST BADGE SLIDER ──────────────────────────────────── */}
      <section className="border-y border-border bg-primary/[0.03] py-4 overflow-hidden">
        <InfiniteSlider gap={48} speed={60} speedOnHover={180}>
          {trustBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2 whitespace-nowrap">
              <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
              <span className="text-sm font-medium text-muted-foreground tracking-wide">{badge}</span>
            </div>
          ))}
        </InfiniteSlider>
      </section>

      {/* ── STATS SECTION ──────────────────────────────────────── */}
      <section className="py-16 px-4 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="relative max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '4.9★', label: 'Google Rating' },
            { value: '232+', label: 'Happy Customers' },
            { value: '10+', label: 'Years Experience' },
            { value: '100%', label: 'Licensed & Insured' },
          ].map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="text-center">
              <p className="font-display text-4xl md:text-5xl font-bold text-primary-foreground/95 leading-none">
                {stat.value}
              </p>
              <p className="text-primary-foreground/60 text-sm mt-2 tracking-wide">{stat.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ── SERVICES / FEATURES GRID ───────────────────────────── */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">What We Do</p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
              Moving Made Simple,
              <br />
              <span className="italic text-foreground/80">Every Time.</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-md mx-auto text-sm md:text-base leading-relaxed">
              From studio apartments to full office relocations — we handle it all with professionalism and care.
            </p>
          </AnimatedSection>

          {/* Feature Cards Grid — Component 4 */}
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 divide-x divide-y divide-dashed border border-dashed border-border rounded-2xl overflow-hidden">
              {features.map((feature, i) => (
                <FeatureCard key={i} feature={feature} />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── PHOTO BAND ─────────────────────────────────────────── */}
      <section className="py-4 overflow-hidden bg-secondary/30 border-y border-border">
        <InfiniteSlider gap={12} speed={50} reverse>
          {[
            '/img1.jpg',
            '/img2.jpg',
            '/img4.jpg',
            '/img5.jpg',
            '/img6.jpg',
            '/img7.jpg',
            '/img8.jpg',
          ].map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt="Ohana Moving team at work"
              className="h-40 w-64 object-cover rounded-xl flex-shrink-0 opacity-80"
              loading="lazy"
            />
          ))}
        </InfiniteSlider>
      </section>

      {/* ── REVIEWS ────────────────────────────────────────────── */}
      <section id="reviews" className="py-20 px-4 bg-warm-gradient">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Our Customers Say It Best
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <Stars count={5} />
              <span className="text-sm font-semibold text-foreground">4.9 out of 5</span>
              <span className="text-muted-foreground text-sm">· 232 Google Reviews</span>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviews.map((review, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Quote className="w-6 h-6 text-accent/40 mb-3" />
                  <p className="text-sm text-foreground/80 leading-relaxed mb-5 italic">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">{review.avatar}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{review.name}</p>
                        <p className="text-xs text-muted-foreground">Verified Google Review</p>
                      </div>
                    </div>
                    <Stars count={review.rating} />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.4} className="text-center mt-8">
            <a
              href="https://g.co/kgs/ohana-moving"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="default" className="gap-2 text-sm">
                Read All Reviews on Google
                <ChevronRight className="w-4 h-4" />
              </Button>
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CONTACT + MAP SECTION ──────────────────────────────── */}
      <section id="contact" className="py-20 px-4 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-dark" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-dark)" />
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Left — Contact Info */}
            <AnimatedSection>
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground leading-tight mb-6">
                Ready to Move?
                <br />
                <span className="italic opacity-80">Let&apos;s Talk.</span>
              </h2>

              <div className="space-y-5 mb-8">
                {[
                  { icon: Phone, label: 'Phone', value: '386-215-4927', href: 'tel:3862154927' },
                  { icon: MapPin, label: 'Address', value: '2461 Courtland Blvd, Deltona, FL 32738', href: '#' },
                  { icon: Clock, label: 'Hours', value: 'Open Today — Call for Hours', href: '#' },
                  { icon: Mail, label: 'Website', value: 'www.MoveWithOhana.com', href: 'http://www.MoveWithOhana.com' },
                ].map(({ icon: Icon, label, value, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
                      <Icon className="w-4.5 h-4.5 text-primary-foreground/80" />
                    </div>
                    <div>
                      <p className="text-primary-foreground/50 text-xs tracking-wide uppercase font-medium">{label}</p>
                      <p className="text-primary-foreground/90 text-sm font-medium group-hover:text-accent transition-colors duration-200">
                        {value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <Button asChild variant="coral" size="lg" className="gap-2 w-full sm:w-auto font-semibold shadow-xl shadow-accent/30">
                <a href="tel:3862154927">
                  <PhoneCall className="w-4 h-4" />
                  Call Now — Free Quote
                </a>
              </Button>
            </AnimatedSection>

            {/* Right — LocationMap (Component 2) + Service Areas */}
            <AnimatedSection delay={0.2} className="flex flex-col gap-8">
              <div>
                <p className="text-primary-foreground/50 text-xs tracking-widest uppercase font-medium mb-4">
                  Our Location
                </p>
                <div className="flex items-start gap-6 flex-wrap">
                  {/* LocationMap — Component 2 */}
                  <LocationMap
                    location="Deltona, FL"
                    coordinates="28.9005° N, 81.2637° W"
                    className=""
                  />
                  <div className="flex flex-col justify-center gap-2 text-sm text-primary-foreground/70">
                    <p className="font-display font-semibold text-primary-foreground text-base">Serving Central Florida</p>
                    {['Deltona', 'Daytona Beach', 'Deland', 'Edgewater', 'Sanford', 'Orange City'].map((city) => (
                      <div key={city} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        <span>{city}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick contact card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                <p className="text-primary-foreground/80 text-sm font-medium mb-1">⚡ Quick Response</p>
                <p className="text-primary-foreground/50 text-xs leading-relaxed">
                  Call or text us at <strong className="text-accent">386-215-4927</strong> for same-day quotes.
                  Most moves can be scheduled within 24–48 hours.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="bg-[hsl(220,48%,14%)] text-primary-foreground/60 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-8 mb-10">
            <div className="max-w-xs">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Truck className="w-4 h-4 text-accent" />
                </div>
                <span className="font-display font-bold text-primary-foreground text-base">
                  Ohana Moving Company LLC
                </span>
              </div>
              <p className="text-sm leading-relaxed text-primary-foreground/50">
                Family-owned movers specializing in speedy moves with or without storage. Affordable rates, punctual and professional staff.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <p className="text-primary-foreground/80 font-semibold mb-3 text-xs tracking-widest uppercase">Services</p>
                {['Local Moves', 'Long Distance', 'Storage', 'Packing', 'Commercial', 'Residential'].map((s) => (
                  <p key={s} className="mb-1.5 hover:text-accent transition-colors cursor-pointer">{s}</p>
                ))}
              </div>
              <div>
                <p className="text-primary-foreground/80 font-semibold mb-3 text-xs tracking-widest uppercase">Contact</p>
                <p className="mb-1.5">386-215-4927</p>
                <p className="mb-1.5">Deltona, FL 32738</p>
                <p className="mb-1.5">MoveWithOhana.com</p>
                <div className="flex gap-3 mt-3">
                  <Facebook className="w-4 h-4 hover:text-accent transition-colors cursor-pointer" />
                  <Instagram className="w-4 h-4 hover:text-accent transition-colors cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/30">
            <p>© {new Date().getFullYear()} Ohana Moving Company LLC. All rights reserved.</p>
            <p>Licensed & Insured · Deltona, FL · Serving Central Florida</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
