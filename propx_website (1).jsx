export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <section className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">PropX</h1>
        <p className="text-xl text-gray-300">Funded Trading Challenges Built for Serious Traders</p>
        <div className="mt-6">
          <button className="bg-blue-600 px-6 py-3 rounded-xl text-white font-semibold hover:bg-blue-500 transition">Get Funded</button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-800 p-6 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-2">Step 1: The Challenge</h2>
          <p className="text-gray-400">Pass our evaluation challenge by hitting a profit target while staying within our risk parameters.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-2">Step 2: Verification</h2>
          <p className="text-gray-400">Confirm your skill in a second phase with less pressure and same risk rules.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-semibold mb-2">Step 3: Get Funded</h2>
          <p className="text-gray-400">Trade our capital, earn up to 90% profit share, and scale your account with performance.</p>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-6">Why Traders Choose PropX</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-800 p-6 rounded-xl shadow-xl">
            <h3 className="text-xl font-semibold">Fair & Transparent Rules</h3>
            <p className="text-gray-400">We offer realistic drawdown limits, generous timeframes, and instant payouts.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-xl">
            <h3 className="text-xl font-semibold">Modern Tech Stack</h3>
            <p className="text-gray-400">Track your challenge and funded performance in real-time with our proprietary dashboard.</p>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-bold text-center mb-8">Choose Your Challenge</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl text-center">
            <h3 className="text-2xl font-semibold mb-4">$10,000 Account</h3>
            <p className="text-gray-400 mb-4">Profit Target: 10% | Max Loss: 5%</p>
            <p className="text-2xl font-bold mb-4">$89</p>
            <button className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-500 transition">Buy Now</button>
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl text-center">
            <h3 className="text-2xl font-semibold mb-4">$25,000 Account</h3>
            <p className="text-gray-400 mb-4">Profit Target: 10% | Max Loss: 5%</p>
            <p className="text-2xl font-bold mb-4">$149</p>
            <button className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-500 transition">Buy Now</button>
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl shadow-xl text-center">
            <h3 className="text-2xl font-semibold mb-4">$50,000 Account</h3>
            <p className="text-gray-400 mb-4">Profit Target: 10% | Max Loss: 5%</p>
            <p className="text-2xl font-bold mb-4">$249</p>
            <button className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-500 transition">Buy Now</button>
          </div>
        </div>
        <div className="text-center text-gray-400 mt-6">
          <p>We accept BTC and major credit/debit cards as payment options.</p>
          <p>Send BTC payments to:</p>
          <p className="text-green-400 font-mono">bc1qrszhrrlkt393wklyvj052c55j95ych9z2ngt8c</p>
          <img src="/propX_btc_qr.png" alt="BTC QR Code" className="mx-auto mt-4 w-40 h-40" />
          <p className="text-sm mt-4">Please email proof of payment to support@propx.io after sending BTC. Your challenge will be activated within 24 hours.</p>
        </div>
      </section>

      <section className="mt-20 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">Challenge Rules</h2>
        <ul className="text-gray-300 space-y-4 list-disc list-inside">
          <li>Daily Drawdown Limit: 3%</li>
          <li>Total Maximum Drawdown: 5%</li>
          <li>Profit Target: 10% (Phase 1), 5% (Phase 2)</li>
          <li>Minimum Trading Days: 5</li>
          <li>Maximum Trading Period: 30 days (Phase 1), 60 days (Phase 2)</li>
          <li>News Trading: Allowed</li>
          <li>Weekend Holding: Not Allowed</li>
          <li>Consistency Rule: No</li>
          <li>Leverage: Up to 1:100</li>
          <li>No Trading Multiple Positions of Same Pair Simultaneously</li>
          <li>No Martingale or Grid Strategies</li>
          <li>Stop-Loss Required on All Trades</li>
          <li>Daily Max Loss: Breaching ends the account</li>
          <li>Max Account Loss: Breaching ends the account</li>
          <li>Don't open trades on multiple accounts simultaneously</li>
          <li>Don't pass one account and then repeat the same trades on another</li>
          <li>Using 3rd party signals or trade copying services is prohibited</li>
        </ul>
      </section>

      <section className="mt-20 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">FAQ</h2>
        <ul className="text-gray-300 space-y-4 list-disc list-inside">
          <li><strong>How do I get started?</strong> — Choose a challenge size, complete payment, and start trading.</li>
          <li><strong>When do I receive my funded account?</strong> — Once you pass Phase 2, funding is issued within 1-2 business days.</li>
          <li><strong>Is BTC the only crypto accepted?</strong> — For now, we only accept BTC to the wallet shown above.</li>
        </ul>
      </section>

      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Need Help?</h2>
        <p className="text-gray-400">Email us at <a className="text-blue-400" href="mailto:support@propx.io">support@propx.io</a> or use the chat widget on the bottom right.</p>
      </section>

      <footer className="mt-24 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} PropX. All rights reserved. | <a href="#" className="underline">Terms & Conditions</a>
      </footer>
    </main>
  );
}
