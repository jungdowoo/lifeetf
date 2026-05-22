import yahooFinance from 'yahoo-finance2';

async function test() {
  try {
    const quote = await yahooFinance.quote('SCHD');
    console.log('SCHD:', {
      price: quote.regularMarketPrice,
      yield: quote.trailingAnnualDividendYield,
    });
    
    const krQuote = await yahooFinance.quote('005930.KS');
    console.log('005930.KS:', {
      price: krQuote.regularMarketPrice,
      yield: krQuote.trailingAnnualDividendYield,
    });
  } catch (err) {
    console.error(err);
  }
}

test();
