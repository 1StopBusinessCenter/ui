<script lang="ts">
	import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
</script>

<div class="h-72 w-full rounded-lg border">
	<MessageScroller.Provider>
		<MessageScroller.Root>
			<MessageScroller.Viewport
				><MessageScroller.Content>
					{#each Array.from({ length: 12 }, (_, i) => i + 1) as i (i)}
						<MessageScroller.Item id={`message-${i}`}
							><p class="p-4">お知らせ {i}：申請内容を確認しました。</p></MessageScroller.Item
						>
					{/each}
				</MessageScroller.Content></MessageScroller.Viewport
			>
			<MessageScroller.Button aria-label="最新のメッセージへ" />
		</MessageScroller.Root>
	</MessageScroller.Provider>
</div>
