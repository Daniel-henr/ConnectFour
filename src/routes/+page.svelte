<script lang="ts">
	import logo from '$lib/assets/Component 12.png';
	import play from '$lib/assets/icons/play-solid.svg';
	import team from '$lib/assets/icons/users-solid.svg';
	
	//css
	import '../css/home.css'
	import '../css/animation.css';
</script>

<main class="home">
	<!-- Conteúdo principal  -->
	<div class="container">
		<div class="logo animate">
			<img src={logo} alt="Connect Four Logo" class="logo" />
		</div>
		<div class="slogan-container animate">
			<div class="slogan-line"></div>
			<p class="slogan">Every Move Counts</p>
			<div class="slogan-line"></div>
		</div>
		<div class="botoes">
			<a href="/game" rel="external" class="start-game animate">
					<img src={play} alt="Play Icon" />
				play
			</a>
			<a href="/about" rel="external" class="about-us animate">
				<img src={team} alt="Team Icon" />
				About us
			</a>
		</div>
	</div>
</main>

