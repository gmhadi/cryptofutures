import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import PriceWidget from '@/components/PriceWidget';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  BarChart3, 
  Shield, 
  Zap, 
  Globe, 
  Lock,
  ArrowRight,
  Star,
  Users,
  Award
} from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "Real-Time Trading",
      description: "Execute trades with lightning-fast execution and real-time market data.",
      color: "text-neon-cyan"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics", 
      description: "Professional-grade charts and analysis tools for informed decisions.",
      color: "text-neon-purple"
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "Multi-layer security protocols to protect your digital assets.",
      color: "text-neon-green"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Ultra-low latency trading infrastructure for optimal performance.",
      color: "text-neon-orange"
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Access to worldwide cryptocurrency exchanges and trading pairs.",
      color: "text-crypto-bitcoin"
    },
    {
      icon: Lock,
      title: "Secure Wallet",
      description: "Industry-leading cold storage and multi-signature security.",
      color: "text-crypto-ethereum"
    }
  ];

  const whyChooseUs = [
    {
      title: "Professional Traders",
      description: "Used by over 2M+ professional traders worldwide",
      icon: Users,
      stat: "2M+"
    },
    {
      title: "Market Coverage", 
      description: "Access to 500+ cryptocurrency trading pairs",
      icon: Globe,
      stat: "500+"
    },
    {
      title: "Award Winning",
      description: "Recognized as the best crypto platform 2024",
      icon: Award,
      stat: "#1"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PriceWidget className="mt-16" />
      
      {/* Hero Section */}
      <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-slide-up">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/30 px-4 py-2 text-sm">
              <Star className="w-4 h-4 mr-2" />
              #1 Crypto Trading Platform
            </Badge>
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold text-primary mb-6 leading-tight">
              Trade Crypto Futures
              <span className="block bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
                Like a Pro
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed">
              Experience the future of cryptocurrency futures trading with our advanced platform. 
              Real-time data & professional tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="hero" size="xl" className="animate-neon-pulse">
                Start Trading Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="xl">
                Explore Platform
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-primary mb-6 animate-slide-up">
              Features & Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
              Everything you need to trade cryptocurrencies like a professional
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={feature.title}
                  className="crypto-card group animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="p-8 text-center">
                    <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-orbitron font-semibold text-primary mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-primary mb-6 animate-slide-up">
              Why Choose CryptoFutures
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
              Trusted by millions of traders worldwide for superior performance and security
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card 
                  key={item.title}
                  className="crypto-card text-center group animate-slide-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="p-8">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                      <Icon className="w-10 h-10 text-background" />
                    </div>
                    <div className="text-4xl font-orbitron font-bold text-primary mb-2">
                      {item.stat}
                    </div>
                    <h3 className="text-xl font-orbitron font-semibold text-primary mb-4">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-primary mb-6 animate-slide-up">
            Ready to Start Trading?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
            Join millions of traders and experience the future of cryptocurrency trading
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/futures">
              <Button variant="glow" size="xl" className="animate-neon-pulse">
                View Live Markets
                <TrendingUp className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/analysis">
              <Button variant="crypto" size="xl">
                Advanced Analytics
                <BarChart3 className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
     <footer className="bg-card/30 backdrop-blur-md border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="p-2 bg-gradient-neon rounded-lg">
                <TrendingUp className="w-6 h-6 text-background" />
              </div>
              <span className="text-2xl font-orbitron font-bold text-gradient-neon">
                CryptoFutures
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
              Professional cryptocurrency trading dashboard built for the future of finance. 
              Real-time data, advanced analytics, and secure trading all in one platform.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-muted/20 rounded-lg text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-muted/20 rounded-lg text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-muted/20 rounded-lg text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@CryptoFutures.com"
                className="p-2 bg-muted/20 rounded-lg text-muted-foreground hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-orbitron font-semibold mb-4 text-gradient-neon">
              Quick Links
            </h3>
            <div className="space-y-3">
              <Link
                to="/futures"
                className="block text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                Futures Trading
              </Link>
              <Link
                to="/analysis"
                className="block text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                Market Analysis
              </Link>
              <Link
                to="/news"
                className="block text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                Crypto News
              </Link>
              <a
                href="#"
                className="block text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                API Documentation
              </a>
            </div>
          </div>

          {/* External Resources */}
          <div>
            <h3 className="text-lg font-orbitron font-semibold mb-4 text-gradient-neon">
              Resources
            </h3>
            <div className="space-y-3">
              <a
                href="https://www.tradingview.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                TradingView
                <ExternalLink className="w-3 h-3 ml-2" />
              </a>
              <a
                href="https://www.coinglass.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                CoinGlass
                <ExternalLink className="w-3 h-3 ml-2" />
              </a>
              <a
                href="https://coinmarketcap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                CoinMarketCap
                <ExternalLink className="w-3 h-3 ml-2" />
              </a>
              <a
                href="https://www.binance.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
              >
                Binance
                <ExternalLink className="w-3 h-3 ml-2" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
              © 2025 ABDUL HADI. All rights reserved. Built with ❤️ for traders.
          </div>
          <div className="flex space-x-6 text-sm">
            <a
              href="#"
              className="text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-neon-cyan transition-colors duration-300"
            >
              Risk Disclosure
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Index;
