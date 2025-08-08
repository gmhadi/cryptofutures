import { Card } from "@/components/ui/card";
import { BarChart3, Activity, Zap } from "lucide-react";

interface AnalyticsWidgetProps {
  title: string;
  description: string;
  widgetType: 'screener' | 'chart' | 'liquidation' | 'bubbles' | 'heatmap';
}

const AnalyticsWidget = ({ title, description, widgetType }: AnalyticsWidgetProps) => {
  const getWidgetContent = () => {
    switch (widgetType) {
      case 'screener':
        return (
          <iframe
            src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_screener&defaultColumn=overview&market=crypto&screener_type=crypto_mkt&displayCurrency=USD&colorTheme=dark&locale=en"
            className="w-full h-full border-0 rounded-lg"
            title="Crypto Screener"
          />
        );
      case 'chart':
        return (
          <iframe
            src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_superchart&symbol=BINANCE:BTCUSDT&interval=15&hidesidetoolbar=1&hidetabs=1&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=[]&theme=dark&style=1&timezone=Etc%2FUTC&withdateranges=1&hideideas=1&locale=en&hide_top_toolbar=1"
            className="w-full h-full border-0 rounded-lg"
            title="Advanced Chart"
          />
        );
      case 'liquidation':
        return (
          <div className="w-full h-full bg-muted/10 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-destructive/20 rounded-full flex items-center justify-center animate-pulse-glow">
                <Zap className="w-8 h-8 text-destructive" />
              </div>
              <div className="text-muted-foreground text-sm">
                CoinGlass Liquidation Heatmap
              </div>
              <div className="text-xs text-muted-foreground mt-2">
                Real-time liquidation data
              </div>
            </div>
          </div>
        );
      case 'bubbles':
        return (
          <div className="w-full h-full bg-muted/10 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-neon-purple/20 rounded-full flex items-center justify-center animate-pulse-glow">
                <Activity className="w-8 h-8 text-neon-purple" />
              </div>
              <div className="text-muted-foreground text-sm">
                Coinbubble Interactive Widget
              </div>
              <div className="text-xs text-muted-foreground mt-2">
                Market visualization bubbles
              </div>
            </div>
          </div>
        );
      case 'heatmap':
        return (
          <iframe
            src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_heatmap&symbol=BITSTAMP:BTCUSD&colorTheme=dark&isTransparent=false&displayMode=adaptive&locale=en"
            className="w-full h-full border-0 rounded-lg"
            title="Market Heatmap"
          />
        );
      default:
        return (
          <div className="w-full h-full bg-muted/10 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <div className="text-muted-foreground">Widget Loading...</div>
            </div>
          </div>
        );
    }
  };

  return (
    <Card className="p-6 bg-card border-border hover:border-neon-cyan transition-all duration-300 neon-border group animate-scale-in">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-orbitron font-bold text-gradient-neon mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>

      {/* Widget Content */}
      <div className="w-full h-96 overflow-hidden rounded-lg">
        {getWidgetContent()}
      </div>
    </Card>
  );
};

export default AnalyticsWidget;
