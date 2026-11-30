<script lang="ts">
	let { poolHost = 'wesley.catchthatrabbit.com:8008', extraPoolHost = 'aiden.catchthatrabbit.com:8008' }: { poolHost?: string; extraPoolHost?: string } = $props();
</script>

<section class="mining-manual" aria-labelledby="mining-manual-title">
	<div class="manual-heading">
		<p class="eyebrow">COREMINER MANUAL</p>
		<h2 id="mining-manual-title">From download to your first share</h2>
		<p>CoreMiner is a CPU miner. You need a Core wallet address, a Linux computer and a pool address. Your wallet receives rewards; the worker name identifies this machine on the pool dashboard.</p>
	</div>
	<div class="manual-grid">
		<article class="manual-card">
			<span class="manual-number">01</span>
			<h3>Download and unpack</h3>
			<p>Choose the <code>linux-x86_64</code> or <code>linux-arm64</code> archive that matches your CPU from the <a href="https://github.com/catchthatrabbit/coreminer/releases" target="_blank" rel="noreferrer">CoreMiner releases</a>. Extract it and open the <code>coreapp</code> directory.</p>
			<pre><code>tar -xzf coreminer-linux-x86_64.tar.gz
cd coreapp</code></pre>
			<p class="manual-note">Replace the archive name with <code>coreminer-linux-arm64.tar.gz</code> on ARM64. The release does not include a 32-bit binary.</p>
		</article>
		<article class="manual-card">
			<span class="manual-number">02</span>
			<h3>Configure with mine.sh</h3>
			<p>Start the interactive menu from <code>coreapp</code>:</p>
			<pre><code>bash scripts/mine.sh</code></pre>
			<p>Choose <strong>5</strong> to enter your wallet, worker name and CPU thread count. Choose <strong>2</strong> to add a pool such as <code>{poolHost}</code>. You can add a backup pool the same way. Choose <strong>3</strong> to review the list.</p>
		</article>
		<article class="manual-card">
			<span class="manual-number">03</span>
			<h3>Start mining</h3>
			<p>Choose <strong>1</strong> in the menu. CoreMiner connects to the pools in the order shown. To start it again later without opening the menu, run:</p>
			<pre><code>bash scripts/mine.sh --start</code></pre>
			<p>Leave the terminal open while mining. Use <kbd>Ctrl</kbd> + <kbd>C</kbd> to stop. Your settings remain in <code>coreapp/pool.cfg</code>.</p>
		</article>
	</div>
	<div class="manual-extra">
		<article class="manual-card">
			<h3>Automatic Linux install</h3>
			<p>If you prefer an installer, this downloads the matching release to <code>~/.local/share/coreminer</code> and opens the same <code>mine.sh</code> menu:</p>
			<pre><code>bash &lt;(curl -fsSL https://raw.githubusercontent.com/catchthatrabbit/coreminer/master/scripts/install.sh)</code></pre>
			<p>Run it again to update the binary and scripts; the existing <code>pool.cfg</code> is retained. Restart a running miner after an update.</p>
		</article>
		<article class="manual-card">
			<h3>Using the config download above</h3>
			<p>Place the downloaded <code>pool.cfg</code> in <code>coreapp</code>, beside the <code>coreminer</code> binary. Then run <code>bash scripts/mine.sh --start</code>. The website file already contains your wallet, worker, thread count and selected pools, so you do not need to repeat menu setup.</p>
			<p>The file uses this format (replace the wallet and pool with your own values):</p>
			<pre><code>wallet=cbYOUR_WALLET
worker=worker1
threads=1
pool={poolHost}</code></pre>
		</article>
		<article class="manual-card">
			<h3>Add another pool later</h3>
			<p>Run the menu and choose <strong>2</strong>, or append a pool from the terminal:</p>
			<pre><code>bash scripts/mine.sh --add-pool {extraPoolHost}
bash scripts/mine.sh --list-pools</code></pre>
			<p>Stop and start the running miner to load the new pool. Your existing wallet, worker, threads and pools stay in <code>pool.cfg</code>; no reinstall is needed.</p>
		</article>
		<article class="manual-card">
			<h3>Check your miner</h3>
			<p>Watch the terminal for a pool connection and accepted shares. Your wallet dashboard shows workers and hashrate after the pool receives shares. If the miner does not start, run <code>./coreminer --help</code>, confirm the archive matches your CPU, and check the pool host and port in <code>pool.cfg</code>.</p>
		</article>
	</div>
	<div class="manual-footer">
		<p>For more detail, see the <a href="https://github.com/catchthatrabbit/coreminer/blob/master/docs/START-MINING.md" target="_blank" rel="noreferrer">CoreMiner start-mining manual</a>, the <a href="https://github.com/catchthatrabbit/coreminer/blob/master/docs/AUTOSTART-LINUX.md" target="_blank" rel="noreferrer">Linux autostart guide</a> and the <a href="https://github.com/catchthatrabbit/coreminer/blob/master/README.md" target="_blank" rel="noreferrer">README</a>.</p>
	</div>
</section>

<style>
	.mining-manual { margin-top: 42px; }
	.manual-heading { max-width: 760px; margin-bottom: 22px; }
	.eyebrow { color: #24916e; font-size: 13px; font-weight: 800; letter-spacing: .12em; }
	h2 { font-size: clamp(28px, 4vw, 42px); letter-spacing: -.04em; margin: 0 0 12px; }
	h3 { font-size: 21px; letter-spacing: -.03em; margin: 8px 0 12px; }
	p { line-height: 1.65; }
	.manual-heading p:last-child, .manual-card p, .manual-footer p { color: #596d61; }
	.manual-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
	.manual-extra { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 16px; }
	.manual-card, .manual-footer { background: #fff; border: 1px solid #e2e8e0; border-radius: 18px; padding: 25px; min-width: 0; }
	.manual-card p:last-child { margin-bottom: 0; }
	.manual-number { color: #238b67; font-size: 13px; font-weight: 800; letter-spacing: .1em; }
	pre { background: #173d2f; color: #effff5; padding: 15px; border-radius: 10px; overflow-x: auto; font-size: 14px; line-height: 1.55; }
	code, kbd { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; overflow-wrap: anywhere; }
	a { color: #167552; font-weight: 700; }
	.manual-note { font-size: 14px; }
	.manual-footer { margin-top: 16px; }
	:global(.dark) .manual-card, :global(.dark) .manual-footer { background: #17271e; border-color: #314b38; }
	:global(.dark) .manual-heading p:last-child, :global(.dark) .manual-card p, :global(.dark) .manual-footer p { color: #b4cbb9; }
	:global(.dark) a { color: #8ed9a8; }
	@media (max-width: 850px) { .manual-grid { grid-template-columns: 1fr; } }
	@media (max-width: 650px) { .manual-extra { grid-template-columns: 1fr; } }
</style>
