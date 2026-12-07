<script lang="ts">
	import { Computer, Mail } from '@lucide/svelte';

	import { FileHandlerState } from '$lib/utils.svelte';
	import Heatmap from '$lib/components/Heatmap.svelte';
	import Count from '$lib/components/Count.svelte';
	import Instructions from '$lib/components/Instructions.svelte';
	import TimeSelect from '$lib/components/TimeSelect.svelte';

	const data = new FileHandlerState();

	let selectedYear = $state<string>('All');
	let selectedQuarter = $state<string>('All');

	let filteredAnalysis = $derived.by(() => {
		const analysis = data.analysisObject;

		if (selectedYear === 'All') {
			return analysis;
		}

		const yearData = analysis.years[selectedYear];

		if (selectedQuarter === 'All') {
			return {
				total: yearData.total,
				byTask: yearData.byTask
			};
		}

		const quarterData = yearData.quarters[selectedQuarter];

		return {
			total: quarterData.total,
			byTask: quarterData.byTask
		};
	});
</script>

<h1 class="pb-3 text-primary font-semibold">Qgenda Plus</h1>
<p class="prose max-w-none pb-4">Get analysis and insight of your Qgenda schedule.</p>

<Instructions />
<div class="flex flex-col gap-y-4 mt-10">
	<fieldset class="fieldset">
		<legend class="fieldset-legend">Upload Qgenda CSV export below:</legend>
		<input type="file" class="file-input" accept=".csv" onchange={data.handleFile} />
	</fieldset>

	{#if data.staffNames.length > 0}
		<fieldset class="fieldset">
			<legend class="fieldset-legend">Pick staff:</legend>
			<select bind:value={data.selectedStaff} class="select" onchange={data.analyzeStaff}>
				<option disabled selected>Name</option>
				{#if data.staffNames.length > 0}
					{#each data.staffNames as name (name)}
						<option>{name}</option>
					{/each}
				{/if}
			</select>
		</fieldset>
	{/if}

	<div class="mt-golden-xl divider"></div>

	{#if data.selectedStaff}
		<TimeSelect bind:selectedQuarter bind:selectedYear analysisObject={data.analysisObject} />

		<Count {selectedQuarter} {selectedYear} analysis={filteredAnalysis} />
		<!-- <Heatmap {data} /> -->
		<!-- <pre>
		{JSON.stringify(filteredAnalysis, null, 2)}</pre> -->
	{/if}
</div>

<div class="mt-4 justify-end text-sm text-right flex gap-x-2">
	Made by Kang.
	<a href="mailto:kang.xiang@wfusm.edu"><Mail /></a>
	<a href="https://github.com/kangruixiang/qgenda-plus"><Computer /></a>
</div>
