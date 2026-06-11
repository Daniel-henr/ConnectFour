<script lang="ts">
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
	import restart from '$lib/assets/icons/Restart.svg';
	import flag from '$lib/assets/icons/Flag.svg';

	//instruction logic
	let modalOpen = $state(false);
	let closing = $state(false);

	function openModal() {
		modalOpen = true;
		closing = false;
	}

	function closeModal() {
		closing = true;
		setTimeout(() => {
			modalOpen = false;
			closing = false;
		}, 350); // Match the animation duration
	}
</script>

<main class="home">
	<div class="container">
		<header class="top">
		<a href="/" rel="external" class="logo" >
			<img src={logo} alt="Connect Four Logo" class="logo" />
		</a>
			<button onclick={openModal} class="btn-home" >
				<span>Instructions</span>
			</button>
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
				<button class="btn btn-player-1" id="btn-loss-player-1">
					<img src={flag} alt="Flag Icon" />
					<span>FORFEIT</span>
				</button>
				<button class="btn-restart">
					<img src={restart} alt="Restart Icon" />
					<span>RESTART</span>
				</button>
				<button class="btn btn-player-2" id="btn-loss-player-2">
					<img src={flag} alt="Flag Icon" />
					<span>FORFEIT</span>
				</button>
			</footer>
		</section>
	</div>
	{#if modalOpen}
	<div class="modal-overlay" onclick={closeModal}>
	<div class="modal" class:closing={closing} onclick={(e) => e.stopPropagation()}>
		<h2>How to play</h2>
		<ul>
			<li>
				<p>Two players take turns dropping pieces into the grid — one plays red, the other yellow.</p>
			</li>
			<li>
				<p>Choose a column and your piece will fall to the lowest available row.</p>
			</li>
			<li>
				<p>Be the first to connect 4 pieces horizontally, vertically or diagonally to win.</p>
			</li>
			<li>
				<p>If the grid fills up with no winner, the game ends in a draw.</p>
			</li>
		</ul>
	</div>
	</div>
	{/if}
</main>
