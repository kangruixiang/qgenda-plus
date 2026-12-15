<script lang="ts">
	import { FileHandlerState, getFilteredAnalysis } from '$lib/utils.svelte';
	import Count from '$lib/components/Count.svelte';
	import Instructions from '$lib/components/Instructions.svelte';
	import TimeSelect from '$lib/components/TimeSelect.svelte';
	import File from '$lib/components/File.svelte';
	import Updates from '$lib/components/Updates.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { getQuarterDateRange } from '$lib/analyze';
	import ScheduleReport from '$lib/components/reports/ScheduleReport.svelte';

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

	let quarterDateRange = $derived(
		selectedYear !== 'All' && selectedQuarter !== 'All'
			? getQuarterDateRange(data.personRows, selectedYear, selectedQuarter)
			: undefined
	);
</script>

<div class="flex flex-col 2xl:flex-row 2xl:h-screen 2xl:overflow-hidden gap-golden-lg">
	<div
		class="2xl:w-95 2xl:shrink-0 2xl:h-screen 2xl:overflow-y-auto 2xl:p-golden-xl 2xl:bg-base-300 2xl:flex 2xl:flex-col"
	>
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
		</div>
		<div class="2xl:block hidden mt-auto">
			<Footer />
		</div>
	</div>
	<div class="2xl:flex-1 2xl:min-w-0 2xl:h-screen 2xl:overflow-y-auto 2xl:my-golden-xl">
		<div class="max-w-6xl mx-auto">
			{#if data.selectedStaff}
				<div class="my-golden-xl h-12 bg-base-200 rounded-md">
					<TimeSelect
						bind:selectedQuarter
						bind:selectedYear
						analysisObject={data.analysisObject}
						comparisonAnalysisObject={data2.analysisObject}
					/>
				</div>

				<Count
					{quarterDateRange}
					{selectedQuarter}
					{selectedYear}
					{scheduleName}
					{scheduleTwoName}
					{isSecondSchedule}
					analysis={filteredAnalysis}
					comparisonAnalysis={filteredComparisonAnalysis}
				/>
				<!-- <Heatmap {data} /> -->
			{/if}
		</div>
	</div>

	<!-- <ScheduleReport analysis={data.analysisObject} /> -->

	<div class="2xl:hidden">
		<Footer />
	</div>
</div>
