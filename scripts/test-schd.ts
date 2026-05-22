import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance({ suppressNotices: ['yahooSurvey'] });

async function test() {
  const quote = await yahooFinance.quote('VYM');
  console.log('VYM:', {
    price: quote.regularMarketPrice,
    trailingAnnualDividendYield: quote.trailingAnnualDividendYield,
    trailingAnnualDividendRate: quote.trailingAnnualDividendRate,
    dividendYield: quote.dividendYield,
    dividendRate: quote.dividendRate
  });
}

test();
