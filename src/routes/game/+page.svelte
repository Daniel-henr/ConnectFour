<script lang="ts">
	//css
	import '../../css/game.css';
	import '../../css/animation.css';

	//utils
	import {createExitAnimation} from '$lib/utils';
	const { animateExit, isExiting } = createExitAnimation();
	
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
	let modalClosing = $state(false);

	function openModal() {
		modalOpen = true;
		modalClosing = false;
	}

	function closeModal() {
		modalClosing = true;
		setTimeout(() => {
			modalOpen = false;
			modalClosing = false;
		}, 350); // Match the animation duration


	}
</script>

<main class="home">
	<div class="container">
		<header class="top">
		<a onclick={() => animateExit('/')} rel="external" class="logo animate" class:closing={$isExiting} >
			<img src={logo} alt="Connect Four Logo" class="logo" />
		</a>
			<button onclick={openModal} class="btn-home animate" class:closing={$isExiting} >
				<span>Instructions</span>
			</button>
		</header>

		<section class="game-content">
			<div class="game-turn">
				<div class="game-turn-bar animate" class:closing={$isExiting}>
					<img src={ball} alt="Ball Icon" />
					<p>Player 1's Turn</p>
				</div>
			</div>

			<div class="game-functions">
				<article class="player-card-1 animate" class:closing={$isExiting}>
					<div class="player-avatar">
						<FirstFaller />
					</div>
					<p class="player-name">Player 1</p>
					<div class="player-score">
						<p class="player-score-label">Score</p>
						<p class="player1-score-value">0</p>
					</div>
				</article>

				<Board isExitingStore={isExiting} />

				<article class="player-card-2 animate" class:closing={$isExiting}>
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
				<button class="btn btn-player-1 animate" id="btn-loss-player-1" class:closing={$isExiting}>
					<img src={flag} alt="Flag Icon" />
					<span>FORFEIT</span>
				</button>
				<button class="btn-restart animate" id="btn-restart" class:closing={$isExiting}>
					<img src={restart} alt="Restart Icon" />
					<span>RESTART</span>
				</button>
				<button class="btn btn-player-2 animate" id="btn-loss-player-2" class:closing={$isExiting}>
					<img src={flag} alt="Flag Icon" />
					<span>FORFEIT</span>
				</button>
			</footer>
		</section>
	</div>
	{#if modalOpen}
	<div class="modal-overlay" onclick={closeModal}>
	<div class="modal" class:closing={modalClosing} onclick={(e) => e.stopPropagation()}>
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
