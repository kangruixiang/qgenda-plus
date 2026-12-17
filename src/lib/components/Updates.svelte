<script>
	import { Pencil } from '@lucide/svelte';
</script>

<div class="collapse bg-base-200 border border-base-300 mt-golden-md">
	<input type="checkbox" />
	<div class="collapse-title font-semibold flex gap-x-2 items-center">
		<Pencil size={18} /> Updates
	</div>
	<div class="collapse-content bg-base-200 prose max-w-none">
		<div class="prose p-golden-lg">
			<h4>12/16/2026</h4>
			<ul>
				<li>Added night and weekend total shifts</li>
			</ul>
			<h4>12/13/2026</h4>
			<ul>
				<li>Added separate weekend weights</li>
				<li>Fixed consult weekend counted as a separate shift.</li>
				<li>Added 2 columns layout for larger screens.</li>
				<li>Added quarter dates to make starting/ending dates clearer.</li>
			</ul>
			<h4>12/9/2026</h4>
			<ul>
				<li>Added more categories.</li>
				<li>More and better pie charts</li>
			</ul>
			<h4>12/8/2026</h4>
			<ul>
				<li>
					Fixed fellow's clinic, HP procedures, HP ICUs, CVICU not showing up due to '-' in the
					name. Combined all the random HP ICUs into one.
				</li>
				<li>
					Updated different ICU weights and types. E.g. HP/Lex ICU has its own type. CTICU weight
					updated to 0.9.
				</li>
				<li>Updated width on smaller screens.</li>
				<li>Better colors on pie chart. ICUs are closer in color with slight different shades.</li>
				<li>Updated Davie sleep clinic to 0.5 weight.</li>
			</ul>
		</div>
	</div>
</div>
