<script lang="ts">
	import { setAnalysisState, getAnalysisState } from '$lib/state/analyze.svelte';
	import Count from '$lib/components/Count.svelte';
	import Instructions from '$lib/components/Instructions.svelte';
	import TimeSelect from '$lib/components/TimeSelect.svelte';
	import File from '$lib/components/File.svelte';
	import Updates from '$lib/components/Updates.svelte';
	import Footer from '$lib/components/Footer.svelte';
	// import ScheduleReport from '$lib/components/reports/ScheduleReport.svelte';

	setAnalysisState();
	const analysis = getAnalysisState();
	let scheduleName = $state('Schedule 1');
	let scheduleTwoName = $state('Schedule 2');
	let isSecondSchedule = $state(false);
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
			<File bind:scheduleName bind:scheduleTwoName bind:isSecondSchedule />
		</div>
		<div class="2xl:block hidden mt-auto">
			<Footer />
		</div>
	</div>
	<div class="2xl:flex-1 2xl:min-w-0 2xl:h-screen 2xl:overflow-y-auto 2xl:my-golden-xl">
		<div class="max-w-6xl mx-auto h-full">
			{#if analysis.scheduleOne.selectedStaff}
				<div class="my-golden-xl h-12 bg-base-200 rounded-md">
					<TimeSelect />
				</div>

				<Count {scheduleName} {scheduleTwoName} {isSecondSchedule} />
				<!-- <Heatmap {data} /> -->
			{:else}
				<div class="items-center justify-center h-full hidden 2xl:flex">
					<div>Upload Schedule to Start.</div>
				</div>
			{/if}
		</div>
	</div>

	<!-- <ScheduleReport analysis={data.analysisObject} /> -->

	<div class="2xl:hidden">
		<Footer />
	</div>
</div>
