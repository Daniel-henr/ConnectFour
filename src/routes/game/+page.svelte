<script>
	//css
	import '../../css/game.css';
	
	//components
	import Board from '$lib/component/board.svelte';
	import FirstFaller from '$lib/component/FirstFaller.svelte';
	import SecondFaller from '$lib/component/SecondFaller.svelte';

	//assets - images
	import logo from '$lib/assets/Component 14.png';
	import ball from '$lib/assets/Component 23.svg';

	//assets - icons
	import home from '$lib/assets/icons/Vector.svg';
	import restart from '$lib/assets/icons/Restart.svg';
	import flag from '$lib/assets/icons/Flag.svg';
</script>

<main class="home">
	<div class="container">
		<header class="top">
			<img src={logo} alt="Connect Four Logo" class="logo" />
			<a href="/" rel="external" class="btn-home">
				<img src={home} alt="Home Icon" />
				<span>home</span>
			</a>
		</header>

		<section class="game-content">
			<div class="game-turn">
				<div class="game-turn-bar">
					<img src={ball} alt="Ball Icon" />
					<p>Player 1's Turn</p>
				</div>
			</div>

			<div class="game-functions">
				<article class="player-card-1">
					<div class="player-avatar">
						<FirstFaller />
					</div>
					<p class="player-name">Player 1</p>
					<div class="player-score">
						<p class="player-score-label">Score</p>
						<p class="player1-score-value">0</p>
					</div>
				</article>

				<Board />

				<article class="player-card-2">
					<div class="player-avatar">
						<SecondFaller />
					</div>
					<p class="player-name">Player 2</p>
					<div class="player-score">
						<p class="player-score-label">Score</p>
						<p class="player2-score-value">0</p>
					</div>
				</article>
			</div>

			<footer class="game-options">
				<button class="btn btn-player-1">
					<img src={flag} alt="Flag Icon" />
					<span>FORFEIT</span>
				</button>
				<button class="btn-restart">
					<img src={restart} alt="Restart Icon" />
					<span>RESTART</span>
				</button>
				<button class="btn btn-player-2">
					<img src={flag} alt="Flag Icon" />
					<span>FORFEIT</span>
				</button>
			</footer>
		</section>
	</div>
</main>
