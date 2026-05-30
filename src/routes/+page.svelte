<script lang="ts">
	import logo from '$lib/assets/Component 12.png';
	import play from '$lib/assets/icons/play-solid.svg';
	import team from '$lib/assets/icons/users-solid.svg';
</script>

<main class="home">
	<!-- DIV separada para o grid animado -->
	<div class="grid"></div>

	<!-- Conteúdo principal (acima do grid) -->
	<div class="container">
		<div class="logo">
			<img src={logo} alt="Connect Four Logo" class="logo" />
		</div>
		<div class="slogan-container">
			<div class="slogan-line"></div>
			<p class="slogan">Every Move Counts</p>
			<div class="slogan-line"></div>
		</div>
		<div class="botoes">
			<a href="#" class="start-game">
				<img src={play} alt="Play Icon" />
				play
			</a>
			<a href="#" class="about-us">
				<img src={team} alt="Team Icon" />
				About us
			</a>
		</div>
	</div>
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		font-family: 'Poppins', sans-serif;
	}

	.home {
		position: relative;
		min-height: 100vh;
		width: 100%;
		background: linear-gradient(
			180deg,
			rgba(1, 48, 240, 1) 0%,
			rgba(1, 79, 246, 1) 50%,
			rgba(1, 110, 252, 1) 100%
		);
		display: flex;
		justify-content: center;
		overflow: hidden;
	}

	.grid {
		position: absolute;
		top: -1;
		left: -1;
		width: 100%;
		height: 100%;
		background-image:
			repeating-linear-gradient(
				to right,
				rgba(255, 255, 255, 0.1) 0px,
				rgba(255, 255, 255, 0.1) 0.5px,
				transparent 1px,
				transparent 36px
			),
			repeating-linear-gradient(
				to bottom,
				rgba(255, 255, 255, 0.1) 0px,
				rgba(255, 255, 255, 0.1) 0.5px,
				transparent 1px,
				transparent 36px
			);
		z-index: 1;
	}

	.container {
		position: relative;
		z-index: 2;
	}

	.logo {
		justify-content: center;
		padding-bottom: 1vh;
		margin-top: 57px;
	}

	.logo img {
		width: 541.67px;
		height: 172.5px;
	}

	.slogan-container {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1.5rem;
	}

	.slogan-line {
		height: 2px;
		width: 61px;
		background-color: #019FF1;
		box-shadow: 0px 0px 8px 1px rgba(0, 160, 243, 1);
	}

	.slogan {
		color: white;
		font-size: 20px;
		flex-shrink: 1;
		letter-spacing: 15%;
		text-transform: uppercase;
		text-align: center;
		font-weight: normal;
		flex-basis: auto;
	}

	.botoes {
		padding-top: 6rem;
		justify-self: center;
		display: flex;
		flex-direction: column;
	}

	.botoes a {
		color: white;
		text-decoration: none;
		font-size: 5vh;
		letter-spacing: 0.5vh;
		font-weight: 700;
		text-transform: uppercase;
		text-shadow: 0px 4px 8px rgba(0, 0, 0, 0.25);
		width: 23svw;
		height: 9.7vh;
		align-items: center;
		border-radius: 1.2rem;
		border: #2cb9ff solid 0.1rem;
	}

	.start-game {
		display: inline-flex;
		background: linear-gradient(180deg, rgba(0, 168, 252, 1) 0%, rgba(0, 106, 171, 1) 100%);
		justify-content: center;
		margin-bottom: 3.9vh;
		box-shadow: 0px 3px 0px rgba(0, 0, 0, 0.19);
		box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.25);
	}

	.start-game img {
		width: 2.25rem;
		margin-right: 1.5rem;
	}
	.about-us img {
		width: 2.75rem;
		height: 2.75rem;
		padding-right: 0.5rem;
	}

	.about-us {
		background-color: #0439ff;
		box-shadow: 0px 5px 11px rgba(0, 0, 0, 0.35);
		box-shadow: inset 0px -2px 0px 0px rgba(0, 0, 0, 0.25);
		justify-content: center;
		display: inline-flex;
	}
</style>
