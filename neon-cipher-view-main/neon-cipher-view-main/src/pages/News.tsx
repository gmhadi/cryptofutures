import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import PriceWidget from '@/components/PriceWidget';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Clock, TrendingUp } from 'lucide-react';

const NewsPage = () => {
  useEffect(() => {
    // TradingView Timeline Widget
    const timelineScript = document.createElement('script');
    timelineScript.src = 'https://s3.tradingview.com/external-embedding/embed-widget-timeline.js';
    timelineScript.async = true;
    timelineScript.innerHTML = JSON.stringify({
      feedMode: "all_symbols",
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "regular",
      width: "100%",
      height: 500,
      locale: "en"
    });

    const timelineContainer = document.getElementById('tradingview-timeline');
    if (timelineContainer) {
      timelineContainer.appendChild(timelineScript);
    }

  }, []);

  const newsSourcesData = [
    {
      name: "CoinDesk",
      description: "Leading digital media, events and information services company for the crypto asset and blockchain technology community.",
      url: "https://www.coindesk.com/",
      category: "General News"
    },
    {
      name: "Cointelegraph", 
      description: "Independent digital media resource covering a wide range of news on blockchain technology, crypto assets and emerging fintech trends.",
      url: "https://cointelegraph.com/",
      category: "Analysis & News"
    },
    {
      name: "Yahoo Finance - Crypto",
      description: "Comprehensive cryptocurrency market coverage, analysis, and breaking news from Yahoo Finance's dedicated crypto section.",
      url: "https://finance.yahoo.com/topic/crypto/",
      category: "Market Data"
    },
    {
      name: "CryptoSlate",
      description: "Comprehensive news and analysis of the cryptocurrency world featuring Bitcoin, Ethereum, ICOs, breaking news, and trends.",
      url: "https://cryptoslate.com/",
      category: "Market Analysis"
    },
    {
      name: "The Block",
      description: "Leading source for news, research, data & analysis on digital assets and blockchain technology.",
      url: "https://www.theblockcrypto.com/",
      category: "Research & Data"
    },
    {
      name: "Decrypt",
      description: "Independent media platform covering Bitcoin, Ethereum, and the emerging world of open protocols and decentralized software platforms.",
      url: "https://decrypt.co/",
      category: "Technology Focus"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PriceWidget className="mt-16" />
      
      <div className="pt-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-primary mb-4 animate-slide-up">
            Crypto News Center
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
            Stay updated with the latest cryptocurrency news, market analysis, and trending stories
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Timeline Widget */}
          <div className="lg:col-span-2">
            <Card className="crypto-card">
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                  <h3 className="text-2xl font-orbitron font-semibold text-primary">
                    Market Timeline
                  </h3>
                </div>
                <div 
                  id="tradingview-timeline" 
                  className="tradingview-widget w-full bg-card rounded-lg"
                ></div>
              </div>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <Card className="crypto-card">
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <TrendingUp className="w-6 h-6 text-success" />
                  <h3 className="text-xl font-orbitron font-semibold text-primary">
                    Market Sentiment
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Fear & Greed Index</span>
                    <span className="text-2xl font-bold text-success">73</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gradient-to-r from-destructive via-crypto-gold to-success h-2 rounded-full" style={{ width: '73%' }}></div>
                  </div>
                  <p className="text-sm text-muted-foreground">Greed - Market is optimistic</p>
                </div>
              </div>
            </Card>

            <Card className="crypto-card">
              <div className="p-6">
                <h3 className="text-lg font-orbitron font-semibold text-primary mb-4">
                  Trending Topics
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <span className="text-sm">Bitcoin ETF</span>
                    <span className="text-xs text-success">+2.3k mentions</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <span className="text-sm">Ethereum 2.0</span>
                    <span className="text-xs text-success">+1.8k mentions</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <span className="text-sm">DeFi</span>
                    <span className="text-xs text-primary">+1.2k mentions</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* News Sources */}
        <div className="mb-12">
          <h2 className="text-3xl font-orbitron font-bold text-primary mb-8 text-center">
            Trusted News Sources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {newsSourcesData.map((source, index) => (
              <Card 
                key={source.name} 
                className="crypto-card group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-orbitron font-semibold text-primary">
                      {source.name}
                    </h3>
                    <div className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full">
                      <span className="text-xs text-primary font-medium">{source.category}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {source.description}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    onClick={() => window.open(source.url, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit {source.name}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Market News Embed */}
        <Card className="crypto-card mb-12">
          <div className="p-6">
            <h3 className="text-2xl font-orbitron font-semibold text-primary mb-4">
              Live Market News Feed
            </h3>
            <div className="bg-card rounded-lg border border-primary/20 overflow-hidden" style={{ height: '400px' }}>
              <iframe 
                src="https://widget.coindesk.com/"
                width="100%" 
                height="100%" 
                frameBorder="0"
                className="rounded-lg"
                title="CoinDesk News Feed"
              ></iframe>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default NewsPage;