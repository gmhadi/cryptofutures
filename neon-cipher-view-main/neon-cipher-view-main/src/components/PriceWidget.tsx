import { useEffect } from 'react';

interface PriceWidgetProps {
  className?: string;
}

const PriceWidget = ({ className = "" }: PriceWidgetProps) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: "BINANCE:BTCUSD.P", title: "Bitcoin" }, 
        { proName: "BINANCE:ETHUSD.P", title: "Ethereum" }, 
        { proName: "BINANCE:BNBUSDT.P", title: "BNB" }, 
        { proName: "BINANCE:SOLUSDT.P", title: "Solana" }, 
        { proName: "BINANCE:XRPUSDT.P", title: "XRP" }, 
        { proName: "BINANCE:ADAUSDT.P", title: "Cardano" },
        { proName: "BINANCE:AVAXUSDT.P", title: "Avalanche" },
        { proName: "BINANCE:DOTUSDT.P", title: "Polkadot" }
      ],
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "adaptive",
      colorTheme: "dark",
      locale: "en"
    });

    const container = document.getElementById('tradingview-ticker');
    if (container) {
      container.appendChild(script);
    }

    return () => {
      const existingScript = document.getElementById('tradingview-ticker')?.querySelector('script');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className={bg-card/50 backdrop-blur-sm rounded-lg border border-primary/20 ${className}}>
      <div id="tradingview-ticker" className="tradingview-widget-container w-full h-16">
        <div className="tradingview-widget-container__widget"></div>
      </div>
    </div>
  );
};

export default PriceWidget;
