<script lang="ts">
	import Counter from './Counter.svelte';
	// import check_circle_1__light from '$lib/images/check_circle_1__light.svg?src';
	// import interface_validation_check_circle__mini_bold from '$lib/images/interface_validation_check_circle__mini_bold.svg?src';
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="Svelte demo app" />
</svelte:head>

<section>
	<h1>
		<span class="welcome">
			<enhanced:img class="welcome-image" src="#lib/images/svelte-welcome.png" alt="Welcome" />
		</span>

		to your new<br />SvelteKit app
	</h1>

	<h2>
		try editing <strong>src/routes/+page.svelte</strong>
	</h2>

	<Counter />
</section>

<div class="inline border border-red-500">
	<!--<span>{@html check_circle_1__light}</span>-->
</div>

<style>
	section {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		flex: 0.6;
	}

	h1 {
		width: 100%;
	}

	.welcome {
		display: block;
		position: relative;
		width: 100%;
		height: 0;
		padding: 0 0 calc(100% * 495 / 2048) 0;
	}

	.welcome-image {
		position: absolute;
		width: 100%;
		height: 100%;
		top: 0;
		display: block;
	}
</style>
