<script>
	//css
	import '../../css/animation.css';

	let { isExitingStore } = $props();
	
</script>

<div class="board animate" class:closing={$isExitingStore}>
	<div class="row">
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
	</div>
	<div class="row">
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
	</div>
	<div class="row">
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
	</div>
	<div class="row">
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
	</div>
	<div class="row">
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
	</div>
	<div class="row">
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
		<div class="cell"></div>
	</div>
</div>

<style>
	.board {
		display: inline-block;
		background: linear-gradient(135deg, rgba(1, 65, 189, 1) 6%, rgba(1, 41, 172, 1) 29%);
		border: #16bdfc solid 1px;
		box-shadow:
			0px 8px 0px #0123ab,
			0px 23px 15px rgba(1, 35, 171, 0.75);
		padding: 1rem;
		border-radius: 2rem;
	}
	.row {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 0.5rem;
	}
	.cell {
		width: 63px;
		height: 63px;
		background-color: #021e72;
		border: 1px inset rgba(255, 255, 255, 0.3);
		border-radius: 100%;
		box-shadow: inset 0px 4px 8px 0px rgba(0, 0, 0, 0.35);
	}

	.animate {
		animation: popIn 0.5s ease-out;
	}

	.closing {
		animation: popOut 0.5s ease-out forwards;
	}
</style>
