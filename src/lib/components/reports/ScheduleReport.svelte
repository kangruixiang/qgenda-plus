<script lang="ts">
	import type { TaskAnalysis } from '$lib/types';

	type Props = {
		analysis: TaskAnalysis | undefined;
		title?: string;
		period?: string;
	};

	let { analysis, title = 'Schedule Summary', period = '' }: Props = $props();

	const generatedDate = new Date().toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});

	const formatNumber = (value: number, decimals = 1) =>
		new Intl.NumberFormat('en-US', {
			minimumFractionDigits: decimals,
			maximumFractionDigits: decimals
		}).format(value);

	let taskBreakdown = $derived.by(() => {
		if (!analysis) return undefined;
		Object.entries(analysis.byTask)
			.map(([name, stats]) => ({
				name,
				...stats
			}))
			.filter((task) => task.shift > 0 || task.weightedShift > 0)
			.sort((a, b) => b.weightedShift - a.weightedShift);
	});

	function printReport() {
		window.print();
	}
</script>

<svelte:head>
	<title>Schedule Summary</title>
</svelte:head>

{#if analysis}
	<div class="w-full text-neutral-900">
		<!-- Print button -->
		<div class="no-print mb-4 flex justify-end">
			<button
				onclick={printReport}
				class="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-700 transition-colors"
			>
				Print / Save PDF
			</button>
		</div>

		<main class="report mx-auto max-w-[850px] bg-white p-8">
			<!-- Header -->
			<header class="flex items-end justify-between border-b-2 border-neutral-900 pb-5">
				<div>
					<p class="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
						Schedule Report
					</p>

					<h1 class="text-3xl font-bold tracking-tight">Schedule Summary</h1>

					<p class="mt-1 text-sm text-neutral-500">All Schedule</p>
				</div>

				<div class="flex flex-col gap-1 text-right text-xs">
					<span class="text-[10px] font-bold tracking-widest text-neutral-400"> GENERATED </span>
					<strong>{generatedDate}</strong>
				</div>
			</header>

			<!-- Summary -->
			<section class="my-6">
				<!-- Primary statistic -->
				<div class="mb-3 rounded-lg bg-neutral-100 p-5 print:bg-neutral-100">
					<div class="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
						Total Weighted Shifts
					</div>

					<div class="my-1 text-5xl font-bold tracking-tight tabular-nums">
						{formatNumber(analysis.total.weightedShift)}
					</div>

					<div class="text-xs text-neutral-500">
						{formatNumber(analysis.total.shift, 0)} actual shifts
					</div>
				</div>

				<!-- Secondary statistics -->
				<div class="grid grid-cols-3 gap-3">
					<div class="flex flex-col gap-1 rounded-lg border border-neutral-200 p-4">
						<span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
							Night Shifts
						</span>

						<strong class="text-2xl font-bold tracking-tight tabular-nums">
							{formatNumber(analysis.total.nightWeightedShift)}
						</strong>

						<span class="text-[10px] text-neutral-400"> Weighted </span>
					</div>

					<div class="flex flex-col gap-1 rounded-lg border border-neutral-200 p-4">
						<span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
							Weekend Shifts
						</span>

						<strong class="text-2xl font-bold tracking-tight tabular-nums">
							{formatNumber(analysis.total.weekendWeightedShift)}
						</strong>

						<span class="text-[10px] text-neutral-400"> Weighted </span>
					</div>

					<div class="flex flex-col gap-1 rounded-lg border border-neutral-200 p-4">
						<span class="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
							Total Hours
						</span>

						<strong class="text-2xl font-bold tracking-tight tabular-nums">
							{formatNumber(analysis.total.hours, 0)}
						</strong>

						<span class="text-[10px] text-neutral-400"> Hours </span>
					</div>
				</div>
			</section>

			<!-- Shift Breakdown -->
			<section class="mt-7">
				<div class="mb-3 flex items-center justify-between">
					<h2 class="text-base font-bold">Shift Breakdown</h2>

					{#if taskBreakdown}
						<span class="text-xs text-neutral-400">
							{taskBreakdown.length} task types
						</span>
					{/if}
				</div>

				<table class="w-full border-collapse text-xs">
					<thead>
						<tr
							class="border-b border-neutral-300 text-[10px] uppercase tracking-wider text-neutral-500"
						>
							<th class="w-[30%] py-2.5 text-left font-bold"> Task </th>
							<th class="px-2 py-2.5 text-right font-bold"> Shifts </th>
							<th class="px-2 py-2.5 text-right font-bold"> Weighted </th>
							<th class="px-2 py-2.5 text-right font-bold"> Night </th>
							<th class="px-2 py-2.5 text-right font-bold"> Weekend </th>
							<th class="py-2.5 text-right font-bold"> Hours </th>
						</tr>
					</thead>

					<tbody>
						{#each taskBreakdown as task (task.name)}
							<tr class="border-b border-neutral-100">
								<td class="py-2.5 pr-2 text-left font-semibold">
									{task.name}
								</td>

								<td class="px-2 py-2.5 text-right tabular-nums">
									{formatNumber(task.shift, 0)}
								</td>

								<td class="px-2 py-2.5 text-right font-bold tabular-nums">
									{formatNumber(task.weightedShift)}
								</td>

								<td class="px-2 py-2.5 text-right tabular-nums">
									{formatNumber(task.nightWeightedShift)}
								</td>

								<td class="px-2 py-2.5 text-right tabular-nums">
									{formatNumber(task.weekendWeightedShift)}
								</td>

								<td class="py-2.5 text-right tabular-nums">
									{formatNumber(task.hours, 0)}
								</td>
							</tr>
						{/each}
					</tbody>

					<tfoot>
						<tr class="border-t-2 border-neutral-900 font-bold">
							<td class="py-3 text-left">TOTAL</td>
							<td class="px-2 py-3 text-right tabular-nums">
								{formatNumber(analysis.total.shift, 0)}
							</td>
							<td class="px-2 py-3 text-right tabular-nums">
								{formatNumber(analysis.total.weightedShift)}
							</td>
							<td class="px-2 py-3 text-right tabular-nums">
								{formatNumber(analysis.total.nightWeightedShift)}
							</td>
							<td class="px-2 py-3 text-right tabular-nums">
								{formatNumber(analysis.total.weekendWeightedShift)}
							</td>
							<td class="py-3 text-right tabular-nums">
								{formatNumber(analysis.total.hours, 0)}
							</td>
						</tr>
					</tfoot>
				</table>
			</section>

			<!-- Footer -->
			<footer
				class="mt-8 flex justify-between border-t border-neutral-200 pt-3 text-[10px] text-neutral-400"
			>
				<span>Schedule Summary</span>
				<span>All Schedule · {generatedDate}</span>
			</footer>
		</main>
	</div>
{/if}

<style>
	@page {
		size: letter portrait;
		margin: 0.4in;
	}

	@media print {
		.no-print {
			display: none !important;
		}

		.report {
			max-width: none;
			padding: 0;
			margin: 0;
		}

		tr {
			break-inside: avoid;
		}
	}
</style>
