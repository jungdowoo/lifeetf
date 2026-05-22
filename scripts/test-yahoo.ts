import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance({ suppressNotices: ['yahooSurvey'] });

async function test() {
  try {
    const quote = await yahooFinance.quote('AAPL');
    console.log(quote.regularMarketPrice);
  } catch (err: any) {
    console.error(err.message);
  }
}

test();
