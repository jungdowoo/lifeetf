import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance({ suppressNotices: ['yahooSurvey'] });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, '../packages/market-data/src/assets.json');

async function sync() {
  console.log('Starting data sync...');
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  const assets = JSON.parse(rawData);

  // Get USD to KRW
  let usdToKrw = 1380;
  try {
    const fx = await yahooFinance.quote('KRW=X');
    if (fx && fx.regularMarketPrice) {
      usdToKrw = fx.regularMarketPrice;
      console.log(`Current USD/KRW: ${usdToKrw.toFixed(2)}`);
    }
  } catch (e: any) {
    console.warn('Failed to fetch KRW=X, using fallback 1380', e.message);
  }

  // Build a query list
  const queries = assets.map((a: any) => {
    if (a.country === 'KR') {
      return `${a.symbol}.KS`;
    }
    return a.symbol;
  });

  const batchSize = 10;
  for (let i = 0; i < queries.length; i += batchSize) {
    const batch = queries.slice(i, i + batchSize);
    console.log(`Fetching batch ${Math.floor(i / batchSize) + 1}: ${batch.join(', ')}`);
    
    try {
      const quotes = await yahooFinance.quote(batch);
      const quotesArray = Array.isArray(quotes) ? quotes : [quotes];
      
      for (const q of quotesArray) {
        if (!q) continue;
        const rawSymbol = q.symbol.replace('.KS', '');
        const asset = assets.find((a: any) => a.symbol === rawSymbol);
        
        if (asset && q.regularMarketPrice) {
          asset.metrics.latestPrice = q.regularMarketPrice;
          
          if (asset.country === 'US') {
            asset.metrics.latestPriceKrw = Math.round(q.regularMarketPrice * usdToKrw);
          } else {
            asset.metrics.latestPriceKrw = Math.round(q.regularMarketPrice);
          }

          let yieldVal = q.trailingAnnualDividendYield;
          if (yieldVal === undefined || yieldVal === 0) {
            if (q.dividendYield !== undefined && q.dividendYield > 0) {
              yieldVal = q.dividendYield / 100;
            }
          }

          if (yieldVal !== undefined && yieldVal > 0) {
             asset.metrics.dividendYieldTtm = yieldVal;
             
             let divRate = q.trailingAnnualDividendRate;
             if (divRate === undefined || divRate === 0) {
               if (q.dividendRate !== undefined && q.dividendRate > 0) {
                 divRate = q.dividendRate;
               } else {
                 divRate = q.regularMarketPrice * yieldVal;
               }
             }

             asset.metrics.annualDividendTtm = Number(divRate.toFixed(4));
             
             if (asset.country === 'US') {
                asset.metrics.annualDividendTtmKrw = Math.round(asset.metrics.annualDividendTtm * usdToKrw);
             } else {
                asset.metrics.annualDividendTtmKrw = Math.round(asset.metrics.annualDividendTtm);
             }
             asset.metrics.monthlyAverageDividendPerShare = Math.round(asset.metrics.annualDividendTtmKrw / 12);
          }
          
          // ADD EX-DIVIDEND DATE IF AVAILABLE
          if (q.exDividendDate) {
             asset.metrics.exDividendDate = q.exDividendDate.toISOString();
          }

          asset.metrics.calculationBasisDate = new Date().toISOString().split('T')[0];
        }
      }
    } catch (err: any) {
      console.error(`Error fetching batch: ${err.message}`);
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  fs.writeFileSync(dataPath, JSON.stringify(assets, null, 2));
  console.log('Sync complete! Saved to assets.json');

  const metaPath = path.resolve(__dirname, '../packages/market-data/src/meta.json');
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const formattedDate = `${kst.getUTCFullYear()}. ${String(kst.getUTCMonth() + 1).padStart(2, '0')}. ${String(kst.getUTCDate()).padStart(2, '0')}. ${String(kst.getUTCHours()).padStart(2, '0')}:${String(kst.getUTCMinutes()).padStart(2, '0')} 기준`;
  
  fs.writeFileSync(metaPath, JSON.stringify({ lastUpdatedAt: formattedDate, currentUsdToKrw: Math.round(usdToKrw) }, null, 2));
  console.log(`Saved meta.json: ${formattedDate}`);
}

sync();
