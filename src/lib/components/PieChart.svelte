<script lang="ts">
	import { PieChart, Tooltip } from 'layerchart';
	import { type TaskTypeChart } from '$lib/types';

	type Props = {
		data: TaskTypeChart[] | undefined;
		// title: string;
		selectedYear: string;
	};

	let { data, selectedYear }: Props = $props();
</script>

<div class="space-y-3 my-golden-xl">
	<!-- <h3 class="font-semibold mb-golden-2xl">{title}</h3> -->

	{#if data && data.length > 0}
		<div class="w-full">
			<div style="width: 100%; height: 350px;">
				<PieChart
					{data}
					key="key"
					value="value"
					label="label"
					c="color"
					labels={{
						placement: 'callout',
						class: 'fill-base-content text-sm',
						value: 'label'
					}}
					height={300}
					>{#snippet tooltip({ context })}
						<Tooltip.Root {context} variant="invert">
							{#snippet children({ data })}
								<div class="px-3 py-2 text-sm font-medium">
									{data.label} — {Math.round(data.value * 100) / 100}%
								</div>
							{/snippet}
						</Tooltip.Root>
					{/snippet}</PieChart
				>
			</div>
		</div>
	{:else}
		<p class="text-sm opacity-60 h-87.5 flex items-center justify-center">No data available.</p>
	{/if}
	{#if selectedYear === 'All'}
		<div class="text-center text-sm opacity-60">Tasks below 5% are hidden.</div>
	{/if}
</div>
