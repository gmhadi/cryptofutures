import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import PriceWidget from '@/components/PriceWidget';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

const FuturesPage = () => {
  const pairs = [
    { 
      symbol: 'BTCUSDT.P', 
      name: 'Bitcoin', 
      price: '$96,342.50', 
      change: '+2.34%', 
      volume: '$45.2B',
      marketCap: '$1.9T',
      isPositive: true 
    },
    { 
      symbol: 'ETHUSDT.P', 
      name: 'Ethereum', 
     
      isPositive: true 
    },
    { 
      symbol: 'SOLUSDT.P', 
      name: 'Solana', 
     
      isPositive: false 
    },
    { 
      symbol: 'XRPUSDT.P', 
      name: 'XRP', 
     
      isPositive: true 
    },
    { 
      symbol: 'BNBUSDT.P', 
      name: 'BNB', 
      
      isPositive: true 
    }
  ];

  const createTradingViewWidget = (containerId: string, symbol: string) => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
       "allow_symbol_change": true,
          "calendar": false,
          "details": true,
          "hide_side_toolbar": false,
          "hide_top_toolbar": false,
          "hide_legend": false,
          "hide_volume": false,
          "hotlist": true,
          "interval": "15",
          "locale": "en",
          "save_image": true,
          "style": "1",
          "symbol": "BINANCE:BTCUSDT.P",
          "theme": "dark",
          "timezone": "America/New_York",
          "backgroundColor": "#dccb80",
          "gridColor": "rgba(242, 242, 242, 0.06)",
          "watchlist": [],
          "withdateranges": true,
          "range": "YTD",
          "compareSymbols": [],
          "show_popup_button": true,
          "popup_height": "650",
          "popup_width": "1000",
          "studies": [],
          "autosize": true
    });

    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = '';
      container.appendChild(script);
    }
  };

  useEffect(() => {
    pairs.forEach((pair, index) => {
      setTimeout(() => {
        createTradingViewWidget(`chart-${index}`, pair.symbol);
      }, index * 200);
    });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PriceWidget className="mt-16" />
      
      <div className="pt-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-primary mb-4 animate-slide-up">
            Futures Trading
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
            Real-time futures charts and market data for top cryptocurrency pairs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {pairs.map((pair, index) => (
            <Card 
              key={pair.symbol} 
              className="crypto-card group animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-orbitron font-semibold text-primary">
                    {pair.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{pair.symbol}</p>
                </div>
                <Badge 
                  variant={pair.isPositive ? "default" : "destructive"}
                  className={`flex items-center space-x-1 ${
                    pair.isPositive ? "bg-success/20 text-success border-success/30" : ""
                  }`}
                >
                  {pair.isPositive ? 
                    <TrendingUp className="w-3 h-3" /> : 
                    <TrendingDown className="w-3 h-3" />
                  }
                  <span>{pair.change}</span>
                </Badge>
              </div>

              <div className="h-64 mb-6 bg-card rounded-lg border border-primary/20 overflow-hidden">
                <div 
                  id={`chart-${index}`} 
                  className="tradingview-widget w-full h-full"
                ></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="text-lg font-semibold text-primary">{pair.price}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">24h Volume</p>
                  <p className="text-lg font-semibold">{pair.volume}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Market Cap</p>
                  <p className="text-lg font-semibold">{pair.marketCap}</p>
                </div>
                <div className="space-y-1 flex items-center justify-end">
                  <BarChart3 className="w-8 h-8 text-primary/60 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FuturesPage;