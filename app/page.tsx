'use client';

import Image from 'next/image';
import { Phone, Mail, MapPin, ArrowRight, Leaf, Award, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="Alela Paint Solutions" 
              width={50} 
              height={50}
              className="w-10 h-10"
            />
            <div>
              <h1 className="text-lg font-bold text-primary">ALELA</h1>
              <p className="text-xs text-muted-foreground">Paint Solutions</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-foreground hover:text-primary transition"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="text-foreground hover:text-primary transition"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className="text-foreground hover:text-primary transition"
            >
              Team
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-foreground hover:text-primary transition"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5"></div>
        
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 items-center">
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                <span className="text-primary">Paint with</span> Confidence
              </h1>
              <p className="text-xl text-muted-foreground max-w-md">
                Premium eco-friendly silica fillers for superior paint solutions. Trusted by manufacturers across Africa.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => scrollToSection('products')}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-lg flex items-center gap-2"
              >
                Explore Products <ArrowRight size={20} />
              </Button>
              <Button 
                onClick={() => scrollToSection('contact')}
                variant="outline"
                className="px-8 py-6 text-lg border-2 border-primary text-primary hover:bg-primary/5"
              >
                Get in Touch
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-primary">96.8%</p>
                <p className="text-sm text-muted-foreground">Silica Purity</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">358</p>
                <p className="text-sm text-muted-foreground">m²/g BET</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">2.9%</p>
                <p className="text-sm text-muted-foreground">Moisture</p>
              </div>
            </div>
          </div>

          <div className="relative w-full h-auto flex items-center justify-center">
            <Image
              src="/hero-painter.jpg"
              alt="Paint with Confidence"
              width={500}
              height={700}
              className="w-full h-auto max-w-md md:max-w-lg rounded-2xl shadow-2xl object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">About Alela</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Pioneering sustainable paint solutions with innovative eco-friendly fillers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background rounded-xl p-8 border border-border hover:border-primary transition space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Leaf className="text-primary" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Sustainability</h3>
              <p className="text-muted-foreground">
                Eco-friendly manufacturing processes that minimize environmental impact while delivering premium quality.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 border border-border hover:border-primary transition space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Award className="text-primary" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Premium Quality</h3>
              <p className="text-muted-foreground">
                Rigorous quality control ensures consistent excellence in every batch of silica fillers produced.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 border border-border hover:border-primary transition space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Zap className="text-primary" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Innovation</h3>
              <p className="text-muted-foreground">
                Continuous R&D to develop advanced paint solutions that meet global market standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="w-full py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Products</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              High-quality silica fillers engineered for superior paint performance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group">
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src="/product-filler.jpg"
                  alt="Standard Eco-Silica Fillers"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground">Standard Eco-Silica Fillers</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>Silica Purity:</strong> 96.8%</p>
                  <p><strong>pH Level:</strong> 6.8</p>
                  <p><strong>Surface Area:</strong> 358 m²/g BET</p>
                  <p><strong>Moisture Content:</strong> 2.9%</p>
                  <p><strong>Net Content:</strong> 1000g</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Premium white free-flowing powder ideal for all paint preparation processes.
                </p>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group">
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src="/product-filler-2.jpg"
                  alt="Customized Silica Grades"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground">Customized Silica Grades</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>Feature:</strong> Tailored to specifications</p>
                  <p><strong>Application:</strong> Industrial paint manufacturing</p>
                  <p><strong>Quality:</strong> Consistent batch quality</p>
                  <p><strong>Packaging:</strong> Bulk or custom sizes</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Specialized formulations designed for your unique production requirements.
                </p>
              </div>
            </div>

            {/* Product 3 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group">
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src="/product-filler-3.jpg"
                  alt="Advanced Paint Fillers"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground">Advanced Paint Fillers</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p><strong>Technology:</strong> Latest processing methods</p>
                  <p><strong>Performance:</strong> Enhanced paint durability</p>
                  <p><strong>Eco-Friendly:</strong> Sustainable production</p>
                  <p><strong>Certification:</strong> International standards</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Next-generation silica fillers for premium paint solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Process Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pt-16 border-t border-border">
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-foreground">Manufacturing Excellence</h3>
              <p className="text-muted-foreground text-lg">
                Our state-of-the-art facility employs cutting-edge technology and rigorous quality control to ensure every batch meets the highest standards of purity and performance.
              </p>
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-foreground">Advanced silica processing technology</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-foreground">ISO certified production facility</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-foreground">Comprehensive quality assurance protocols</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-foreground">Environmental sustainability certification</p>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/facility.jpg"
                alt="Manufacturing Facility"
                fill
                className="object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality Control Section */}
      <section className="w-full py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/quality-control.jpg"
                alt="Quality Control Laboratory"
                fill
                className="object-cover rounded-xl"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-foreground">Quality Assurance</h3>
              <p className="text-muted-foreground text-lg">
                Every batch undergoes comprehensive laboratory testing to guarantee exceptional purity, consistency, and performance standards.
              </p>
              <div className="space-y-4">
                <div className="bg-background rounded-lg p-4 border border-border">
                  <p className="font-bold text-primary">Silica Purity Testing</p>
                  <p className="text-sm text-muted-foreground mt-1">Advanced spectroscopy ensures 96.8%+ purity</p>
                </div>
                <div className="bg-background rounded-lg p-4 border border-border">
                  <p className="font-bold text-primary">Surface Area Analysis</p>
                  <p className="text-sm text-muted-foreground mt-1">BET testing confirms optimal particle distribution</p>
                </div>
                <div className="bg-background rounded-lg p-4 border border-border">
                  <p className="font-bold text-primary">Moisture Control</p>
                  <p className="text-sm text-muted-foreground mt-1">Strict protocols maintain ideal moisture levels</p>
                </div>
                <div className="bg-background rounded-lg p-4 border border-border">
                  <p className="font-bold text-primary">pH Stability</p>
                  <p className="text-sm text-muted-foreground mt-1">Consistent pH 6.8 across all batches</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="w-full py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experienced professionals dedicated to excellence in paint solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group">
              <div className="relative h-96 overflow-hidden bg-muted">
                <Image
                  src="/team-tewodros.jpg"
                  alt="Tewodros Asteraye - CEO"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 space-y-3 text-center">
                <h3 className="text-2xl font-bold text-foreground">Tewodros Asteraye</h3>
                <p className="text-primary font-semibold">Chief Executive Officer</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>BA in Management</p>
                  <p>BSc in Computer Engineering</p>
                </div>
                <p className="text-sm text-muted-foreground pt-2">
                  Strategic leadership driving innovation and sustainable growth in paint solutions.
                </p>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group">
              <div className="relative h-96 overflow-hidden bg-muted">
                <Image
                  src="/team-tadlo.jpg"
                  alt="Elsabeth Asteraye - Marketing"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 space-y-3 text-center">
                <h3 className="text-2xl font-bold text-foreground">Elsabeth Asteraye</h3>
                <p className="text-primary font-semibold">Marketing Team Leader</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>BA in Marketing</p>
                  <p>Electrical Engineer</p>
                </div>
                <p className="text-sm text-muted-foreground pt-2">
                  Driving market expansion and building strong relationships with global paint manufacturers.
                </p>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group">
              <div className="relative h-96 overflow-hidden bg-muted">
                <Image
                  src="/team-elsabeth.jpg"
                  alt="Tadlo Bere - Production"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 space-y-3 text-center">
                <h3 className="text-2xl font-bold text-foreground">Tadlo Bere</h3>
                <p className="text-primary font-semibold">Production & Innovation Leader</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Materials Engineer</p>
                  <p>Expert in silica processing</p>
                </div>
                <p className="text-sm text-muted-foreground pt-2">
                  Overseeing advanced manufacturing processes and continuous product innovation.
                </p>
              </div>
            </div>

            {/* Team Member 4 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group">
              <div className="relative h-96 overflow-hidden bg-muted">
                <Image
                  src="/team-comm-leader.jpg"
                  alt="Communication Team Leader"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6 space-y-3 text-center">
                <h3 className="text-2xl font-bold text-foreground">To Be Assigned</h3>
                <p className="text-primary font-semibold">Communication Team Leader</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>BSc in Software Engineering</p>
                  <p>Communications & Business Development</p>
                </div>
                <p className="text-sm text-muted-foreground pt-2">
                  Leading digital communications and stakeholder engagement strategies for Alela.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Customer Traction & Testimonies</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              What our partners say about Alela Paint Solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-80 md:h-auto overflow-hidden">
                  <Image
                    src="/testimonial-ardi.jpg"
                    alt="Ardi Paint Factory"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Ardi Paint Factory</h3>
                    <p className="text-primary font-semibold mb-4">Premium Paint Manufacturer - Addis Ababa</p>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    "We are happy about the initiative and will assist in the development of the production of your filler. Alela's silica fillers have significantly improved our paint quality and consistency. The team is professional, reliable, and committed to excellence."
                  </p>
                  <div className="flex gap-1 text-primary">
                    {'★'.repeat(5)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Patents Section */}
      <section className="w-full py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Certifications & Patents</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our credentials and achievements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Cert 1 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group cursor-pointer">
              <div className="relative h-80 overflow-hidden bg-muted">
                <Image
                  src="/cert-participation.jpg"
                  alt="Certificate of Participation"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <p className="font-semibold text-foreground">Certificate of Participation</p>
                <p className="text-xs text-muted-foreground mt-1">Industry Recognition</p>
              </div>
            </div>

            {/* Patent */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group cursor-pointer">
              <div className="relative h-80 overflow-hidden bg-muted">
                <Image
                  src="/patent-eipoa.jpg"
                  alt="Ethiopian Patent - ET UM1220B1"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <p className="font-semibold text-foreground">Patent ET UM1220B1</p>
                <p className="text-xs text-muted-foreground mt-1">Ethiopian Intellectual Property Authority</p>
              </div>
            </div>

            {/* Cert 2 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group cursor-pointer">
              <div className="relative h-80 overflow-hidden bg-muted">
                <Image
                  src="/cert-graduation.jpg"
                  alt="Certificate of Graduation"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <p className="font-semibold text-foreground">Certificate of Graduation</p>
                <p className="text-xs text-muted-foreground mt-1">ABIC 2024 Program</p>
              </div>
            </div>

            {/* Cert 3 */}
            <div className="bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition group cursor-pointer">
              <div className="relative h-80 overflow-hidden bg-muted">
                <Image
                  src="/cert-recognition.jpg"
                  alt="Certificate of Recognition"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <p className="font-semibold text-foreground">Certificate of Recognition</p>
                <p className="text-xs text-muted-foreground mt-1">IBJPNA Award</p>
              </div>
            </div>
          </div>

          <div className="bg-background rounded-xl p-8 border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-4">Accreditations</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Ethiopian Intellectual Property Authority Patent Registration (ET UM1220B1)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>ABIC 2024 Agro-Business Idea Competition - Certificate of Graduation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>IBJPNA Hackathon Award - Certificate of Recognition for Innovation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Industry Partnership Recognition - Certificate of Participation</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="w-full py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Get in Touch</h2>
            <p className="text-xl text-muted-foreground">
              Ready to partner with Alela Paint Solutions? Contact us today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background rounded-xl p-8 border border-border space-y-4 text-center hover:border-primary transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Phone className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Phone</p>
                <a href="tel:+251902447173" className="text-primary hover:underline">
                  +251 902 447 173
                </a>
              </div>
            </div>

            <div className="bg-background rounded-xl p-8 border border-border space-y-4 text-center hover:border-primary transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Email</p>
                <a href="mailto:tewodrosasteraye@gmail.com" className="text-primary hover:underline">
                  tewodrosasteraye@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-background rounded-xl p-8 border border-border space-y-4 text-center hover:border-primary transition">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Location</p>
                <p className="text-muted-foreground">
                  Addis Ababa, Ethiopia
                </p>
              </div>
            </div>
          </div>

          <div className="bg-background rounded-xl p-8 md:p-12 border border-border space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-foreground">Ready to Paint with Confidence?</h3>
              <p className="text-muted-foreground text-lg">
                Contact our team to discuss your paint filler requirements
              </p>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const email = formData.get('email');
                const message = formData.get('message');
                
                const subject = encodeURIComponent(`Inquiry from ${name}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
                
                window.location.href = `mailto:tewodrosasteraye@gmail.com?subject=${subject}&body=${body}`;
              }}
              className="space-y-4 max-w-2xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <textarea
                name="message"
                placeholder="Your Message"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              ></textarea>
              
              <Button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg rounded-lg"
              >
                Send Message
              </Button>
            </form>

            <div className="border-t border-border pt-8">
              <p className="text-center text-muted-foreground mb-4">Or reach out directly:</p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-center">
                <a href="tel:+251902447173" className="flex items-center gap-2 text-primary hover:underline">
                  <Phone size={20} />
                  <span>+251 902 447 173</span>
                </a>
                <a href="mailto:tewodrosasteraye@gmail.com" className="flex items-center gap-2 text-primary hover:underline">
                  <Mail size={20} />
                  <span>tewodrosasteraye@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-card/50 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Image 
                  src="/logo.png" 
                  alt="Alela" 
                  width={40} 
                  height={40}
                />
                <div>
                  <p className="font-bold text-primary">ALELA</p>
                  <p className="text-xs text-muted-foreground">Paint Solutions</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Premium eco-friendly silica fillers for superior paint solutions.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-primary transition">About</button></li>
                <li><button onClick={() => scrollToSection('products')} className="hover:text-primary transition">Products</button></li>
                <li><button onClick={() => scrollToSection('team')} className="hover:text-primary transition">Team</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-primary transition">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Standard Eco-Silica</li>
                <li>Customized Grades</li>
                <li>Advanced Fillers</li>
                <li>Bulk Solutions</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Phone: +251 902 447 173</li>
                <li>Email: tewodrosasteraye@gmail.com</li>
                <li>Location: Addis Ababa, Ethiopia</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Alela Paint Solutions. All rights reserved. Paint with Confidence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
