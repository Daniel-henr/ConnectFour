<script lang="ts">
    //css
	import '../../css/about.css';
	import '../../css/animation.css';

    //assets - images
	import logo from '../../lib/assets/Component 14.png';
	import grid from '../../lib/assets/lig4_transparente 1.svg';

    //assets - icons
	import home from '../../lib/assets/icons/Vector.svg';
	import brain from '../../lib/assets/icons/brain-solid 1.svg';
	import team from '../../lib/assets/icons/users 4 1.svg';
	import trophy from '../../lib/assets/icons/trophy-solid 1.svg';

	type Aba = 'sobre' | 'creditos';
	let abaAtiva: Aba = 'sobre';

	const features = [
		{
			id: 1,
			icon: brain,
			alt: 'Ícone de cérebro',
			titulo: 'Estratégia',
			descricao: 'Antecipe seus movimentos, antecipe o oponente e vença com inteligência.'
		},
		{
			id: 2,
			icon: team,
			alt: 'Ícone de pessoas',
			titulo: 'Para todos',
			descricao: 'Fácil de aprender, difícil de dominar. Perfeito para todas as idades.'
		},
		{
			id: 3,
			icon: trophy,
			alt: 'Ícone de troféu',
			titulo: 'Desafios',
			descricao: 'Partidas emocionantes, suba no ranking e mostre que você é o melhor.'
		}
	];
</script>

<div class="page">
	<!-- Barra superior -->
	<header class="header">
		<img src={logo} alt="Logo Connect Four" class="header__logo animate" />
		<a href="/" rel="external" class="header__btn-home animate">
			<img src={home} alt="" aria-hidden="true" />
			<span>HOME</span>
		</a>
	</header>

	<!-- Conteúdo principal -->
	<main class="about">
		<!-- Título da seção -->
		<div class="about__titulo-wrapper animate">
			<div class="about__linha"></div>
			<h1 class="about__titulo">SOBRE NÓS</h1>
			<div class="about__linha"></div>
		</div>

		<!-- Layout: nav lateral + conteúdo -->
		<div class="about__layout">
			<!-- Navegação entre abas -->
			<nav class="about__nav animate">
				<button
					class="about__nav-item"
					class:about__nav-item--ativo={abaAtiva === 'sobre'}
					on:click={() => (abaAtiva = 'sobre')}
				>
					<span>ABOUT US</span>
				</button>
				<button
					class="about__nav-item"
					class:about__nav-item--ativo={abaAtiva === 'creditos'}
					on:click={() => (abaAtiva = 'creditos')}
				>
					<sapan>CREDITS</sapan>
				</button>
			</nav>

			<!-- Área de conteúdo que troca conforme a aba -->
			<section class="about__conteudo">
				{#if abaAtiva === 'sobre'}
					<!-- Card principal -->
					<article class="about__card animate">
						<img src={grid} alt="Tabuleiro do Connect Four" class="about__card-imagem" />
						<div class="about__card-texto">
							<h2 class="about__card-titulo">
								CLASSIC STRATEGY.
								<span class="about__card-titulo--destaque">ENDLESS FUN.</span>
							</h2>
							<p class="about__card-descricao">
								Connect Four is a classic strategy game that challenges players to think ahead.
								Connect four pieces of the same color horizontally, vertically, or diagonally before
								your opponent to win.
							</p>
							<ul class="about__card-lista">
								<li>✓ Easy to Learn</li>
								<li>✓ Quick Matches</li>
								<li>✓ Strategic Gameplay</li>
								<li>✓ Fun for All Ages</li>
							</ul>
						</div>
					</article>

					<!-- Features inferiores -->
					<div class="features animate">
						{#each features as feature (feature.id)}
							<div class="features__item">
								<img src={feature.icon} alt={feature.alt} class="features__icone" />
								<h3 class="features__titulo">{feature.titulo}</h3>
								<p class="features__descricao">{feature.descricao}</p>
							</div>
						{/each}
					</div>
				{:else if abaAtiva === 'creditos'}
					<section class="creditos">
						<!-- conteúdo dos créditos virá aqui -->
					</section>
				{/if}
			</section>
		</div>
	</main>
</div>
