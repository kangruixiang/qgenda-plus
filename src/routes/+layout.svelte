<script lang="ts">
	import '../app.css';
	let { children } = $props();
</script>

<div
	class="2xl:my-0 my-10 font-display md:p-golden-xl xl:p-golden-3xl 2xl:p-0 max-w-6xl 2xl:max-w-none mx-auto rounded-lg"
>
	{@render children()}
</div>
