<script lang="ts">
	import { Computer, Mail } from '@lucide/svelte';

	import { FileHandlerState, getFilteredAnalysis } from '$lib/utils.svelte';
	import Heatmap from '$lib/components/Heatmap.svelte';
	import Count from '$lib/components/Count.svelte';
	import Instructions from '$lib/components/Instructions.svelte';
	import TimeSelect from '$lib/components/TimeSelect.svelte';
	import File from '$lib/components/File.svelte';
	import Updates from '$lib/components/Updates.svelte';

	const data = new FileHandlerState();
	const data2 = new FileHandlerState();
	let scheduleName = $state('Schedule 1');
	let scheduleTwoName = $state('Schedule 2');
	let isSecondSchedule = $state(false);

	let selectedYear = $state<string>('All');
	let selectedQuarter = $state<string>('All');

	// used to filter by year and quarter
	let filteredAnalysis = $derived.by(() => {
		const analysis = data.analysisObject;
		if (!analysis) return;
		return getFilteredAnalysis(analysis, selectedYear, selectedQuarter);
	});

	let filteredComparisonAnalysis = $derived.by(() => {
		const analysis = data2.analysisObject;
		if (!analysis) return;
		return getFilteredAnalysis(analysis, selectedYear, selectedQuarter);
	});
</script>

<h1 class="pb-3 text-primary font-semibold">Qgenda Plus</h1>
<p class="prose max-w-none pb-4">Get analysis and insight of your Qgenda schedule.</p>

<Instructions />
<Updates />
<div class="flex flex-col gap-y-4 mt-10">
	<File
		{data}
		{data2}
		bind:scheduleName
		bind:scheduleTwoName
		bind:isSecondSchedule
		refreshYear={() => selectedYear === 'All'}
	/>

	<!-- <pre>{JSON.stringify(data2.analysisObject, null, 2)}</pre> -->

	<!-- <pre>
	Schedule 1 years: {JSON.stringify(Object.keys(data.analysisObject?.years ?? {}))}
	Schedule 2 years: {JSON.stringify(Object.keys(data2.analysisObject?.years ?? {}))}
	Selected year: {selectedYear}
	</pre> -->

	<div class="mt-golden-xl divider"></div>

	{#if data.selectedStaff}
		<TimeSelect
			bind:selectedQuarter
			bind:selectedYear
			analysisObject={data.analysisObject}
			comparisonAnalysisObject={data2.analysisObject}
		/>

		<Count
			{selectedQuarter}
			{selectedYear}
			{scheduleName}
			{scheduleTwoName}
			{isSecondSchedule}
			analysis={filteredAnalysis}
			comparisonAnalysis={filteredComparisonAnalysis}
		/>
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
